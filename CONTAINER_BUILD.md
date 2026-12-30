# In-cluster build (home cluster)
The `troskovnik-build` CronJob in the `troskovnik` namespace builds and deploys without
Docker on this machine. It pins a branch (`main` by default) to its current
commit, builds both `production` images with Kaniko in parallel, preferably on
different nodes, pushes them to
`registry.laskonet.com/troskovnik/{backend,frontend}:latest` and, once both
have pushed, runs `kubectl rollout restart` on both deployments. It is suspended, so it runs only
when triggered by hand:

```
kubectl create job -n troskovnik --from=cronjob/troskovnik-build troskovnik-build-$(date +%s)   # main
scripts/troskovnik-build.sh my-branch    # from a k8s repo checkout: any branch, follows the logs
```

Both builds cache their `RUN` layers in the registry, so `npm ci` re-runs only
when a `package*.json` changes. The registry's `registry-prune-cache` CronJob
deletes cache layers older than 14 days every Sunday. The manifests and details
are in the k8s repo:
[cronjob-build.yaml](https://github.com/kenlasko/k8s/blob/main/manifests/apps/troskovnik/overlays/home/cronjob-build.yaml),
[troskovnik-build.sh](https://github.com/kenlasko/k8s/blob/main/scripts/troskovnik-build.sh)
and the [Troškovnik README](https://github.com/kenlasko/k8s/blob/main/manifests/apps/troskovnik/README.md).

# Local build
The workloads are Deployments, so the pods have generated names
(`troskovnik-backend-<replicaset>-<random>`) rather than the ordinal
`troskovnik-backend-0` a StatefulSet gave them. `kubectl rollout restart` names the
workload instead of a pod, which is both stable and the only form that restarts
every replica at `cluster.mode: multi`.

```
cd ~/troskovnik && REGISTRY=registry.laskonet.com/troskovnik
docker build -t $REGISTRY/backend:latest --target production -f backend/Dockerfile . && docker push $REGISTRY/backend:latest && kubectl rollout restart deployment/troskovnik-backend -n troskovnik
docker build -t $REGISTRY/frontend:latest --target production ./frontend && docker push $REGISTRY/frontend:latest && kubectl rollout restart deployment/troskovnik-frontend -n troskovnik
```

# Manual code scanners
```
docker run --rm -v ~/troskovnik:/tmp/scan bearer/bearer:latest-amd64 scan /tmp/scan --skip-rule=[javascript_lang_logger_leak,javascript_express_https_protocol_missing]
```
