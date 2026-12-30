; Troskovnik's additions to electron-builder's NSIS installer and uninstaller.
;
; electron-builder includes this file ahead of its own template
; (node_modules/app-builder-lib/templates/nsis/) and inserts the macros below
; where the template names them. The template is compiled twice: once as the
; uninstaller (BUILD_UNINSTALLER defined) and once as the installer.
;
;   customHeader            top level of both, after the template's includes:
;                           the directory page's check (installer)
;   customInit              installer .onInit: refuses /allusers
;   customInstallMode       both, when the "who is this for" page is about to
;                           show: skips it, the install is per user
;   customCheckAppRunning   installer: first thing in the install section,
;                           before the old version is uninstalled and before a
;                           file is copied. Uninstaller: before a file is
;                           removed (un.onInit when silent, the uninstall
;                           section otherwise). An update runs both: the new
;                           installer's, then the old uninstaller's.
;                           Defining it REPLACES electron-builder's own "the
;                           application is running" check. The installer's
;                           also replaces how the application is unpacked
;                           (build/extract-in-place.nsh).
;   customUnInstall         uninstaller: in the uninstall section, just before
;                           the installation folder is deleted (on an update
;                           too: the installer runs the old uninstaller)
;   customUnInstallSection  uninstaller: the extra sections; defining it adds
;                           the components page that shows the checkbox
;
; desktop/README.md, "The installer", says what each one is for.

!include LogicLib.nsh
!include FileFunc.nsh

; ---------------------------------------------------------------------------
; Text. English only for now, and all of it here.
; ---------------------------------------------------------------------------

; The folder under %LOCALAPPDATA% that holds the person's data. It is
; APP_DIR_NAME in src/app-paths.ts; src/packaging.spec.ts holds the two equal.
!define TROSKOVNIK_DATA_DIR_NAME "Troskovnik"

; Silent uninstall (/S) keeps the data unless this switch is given.
!define TROSKOVNIK_REMOVE_DATA_SWITCH "--remove-data"

; "Move data folder" (src/move/) records where the data went in a file beside
; the default data folder: <default data folder>-location.ini, an INI file in
; UTF-16, which ReadINIStr reads as Unicode. A move that is under way keeps
; its journal beside it. src/packaging.spec.ts holds these names, and the
; names of what the application creates in a data folder, equal to the
; application's own.
!define TROSKOVNIK_LOCATION_SUFFIX "-location.ini"
!define TROSKOVNIK_JOURNAL_SUFFIX "-move.json"
!define TROSKOVNIK_LOCATION_SECTION "location"
; What makes a folder a Troskovnik data folder: its config.json and, in its
; database folder, the marker the application writes once initdb has finished.
!define TROSKOVNIK_INIT_MARKER "troskovnik.initialized"
!define TROSKOVNIK_ASIDE_TIME_LENGTH 19

; electron-builder passes the package description ("Troskovnik Setup", set in
; electron-builder.yml so that Task Manager names the running setup that) as
; APP_DESCRIPTION, and the template also uses it as the shortcuts' comment and
; the "Installed apps" comment. Those describe the application, not the setup.
!ifdef APP_DESCRIPTION
  !undef APP_DESCRIPTION
!endif
!define APP_DESCRIPTION "Troskovnik"

!define UNINSTALL_SECTION_NAME "Ukloni Troskovnik"
!define TROSKOVNIK_TXT_REMOVE_DATA "Ukloni moje podatke (%LOCALAPPDATA%\${TROSKOVNIK_DATA_DIR_NAME} ili folder u koji su premesteni)"

!define MUI_DIRECTORYPAGE_TEXT_TOP "Instalacija ce postaviti $(^NameDA) u sledeci folder. Izaberite nov ili prazan folder: folder u kome su vasi podaci iz Troskovnika ne moze se koristiti. $_CLICK"

!define TROSKOVNIK_TXT_DIR_IS_DATA "Troskovnik se ne moze instalirati u:$\r$\n$INSTDIR$\r$\n$\r$\nTaj folder je, sadrzi ili se nalazi unutar foldera u kome Troskovnik cuva vase podatke:$\r$\n$troskovnikDataDirHit$\r$\n$\r$\nAzuriranje ili uklanjanje Troskovnika brise sve u njegovom instalacionom folderu, pa bi vasi podaci bili izgubljeni. Pokrenite instalaciju ponovo i izaberite drugi folder."
!define TROSKOVNIK_TXT_DIR_NOT_EMPTY "Troskovnik se ne moze instalirati u:$\r$\n$INSTDIR$\r$\n$\r$\nTaj folder vec sadrzi druge fajlove. Azuriranje ili uklanjanje Troskovnika brise sve u njegovom instalacionom folderu. Pokrenite instalaciju ponovo i izaberite nov ili prazan folder."
!define TROSKOVNIK_TXT_UNINSTALL_HOLDS_DATA "Nista nije uklonjeno.$\r$\n$\r$\nInstalacioni folder sadrzi podatke Troskovnika:$\r$\n$INSTDIR$\r$\n$\r$\nUklanjanje aplikacije obrisalo bi te podatke. Kopirajte folder na sigurno mesto, pa ga obrisite rucno."
!define TROSKOVNIK_TXT_PER_USER_ONLY "Troskovnik se instalira samo za trenutnog korisnika; /allusers nije podrzan."
; The installer's details list (troskovnikShowDetails, customInstall).
!define TROSKOVNIK_TXT_CHECKING "Provera instalacionog foldera i zatvaranje Troskovnika ako je pokrenut..."
!define TROSKOVNIK_TXT_UNPACKING "Kopiranje fajlova... ovo moze potrajati."
!define TROSKOVNIK_TXT_INSTALLED "Troskovnik je instaliran."
!define TROSKOVNIK_TXT_INCOMPLETE "Neki fajlovi Troskovnika nisu mogli biti upisani. Proverite da disk nije pun, pa pokusajte ponovo."

; ---------------------------------------------------------------------------
; Settings
; ---------------------------------------------------------------------------

; In the installation folder while the application is being unpacked
; (build/extract-in-place.nsh): what tells a folder an interrupted Setup left
; behind from a folder with somebody's files in it.
!define TROSKOVNIK_PARTIAL_FILE "troskovnik-setup.partial"
; How many times it unpacks before it asks the person what to do.
!define TROSKOVNIK_EXTRACT_TRIES 3

; How long `Troskovnik.exe --quit` may take. The application gives up waiting for
; itself after 120 seconds (QUIT_WAIT_MS in src/shell/quit-wait.ts); this is
; the installer's own bound in case the process never returns.
!define TROSKOVNIK_QUIT_TIMEOUT_MS 130000
; After that, how many one-second looks to give helper processes that are
; still on their way out before anything is terminated.
!define TROSKOVNIK_SETTLE_TRIES 5
; And how many rounds of terminating before the person is asked to step in.
!define TROSKOVNIK_KILL_TRIES 5

!ifdef BUILD_UNINSTALLER
  !define TROSKOVNIK_UN "un."
!else
  !define TROSKOVNIK_UN ""
!endif

Var troskovnikDataDir     ; %LOCALAPPDATA%\Troskovnik as the application resolves it
Var troskovnikDataDirAlt  ; the same from Windows' own folder table, when it differs
Var troskovnikDataDirMoved ; where "Move data folder" put the data, when it did
Var troskovnikDataDirPrev  ; the copy that move left behind, until it is deleted
Var troskovnikDataDirHit  ; set by TroskovnikRelationToData: the data folder it found
Var pid               ; this process; electron-builder's KILL_PROCESS spares it

; ---------------------------------------------------------------------------
; Paths
; ---------------------------------------------------------------------------

; Stack: path -> the same path in one comparable form: absolute, no "..",
; forward slashes or trailing backslash, and with long names for as much of it
; as exists, so that an 8.3 alias of a folder compares equal to its real name.
Function ${TROSKOVNIK_UN}TroskovnikNormalizePath
  Exch $0
  Push $1
  Push $2
  Push $3
  Push $4
  Push $5

  System::Call 'kernel32::GetFullPathNameW(w r0, i ${NSIS_MAX_STRLEN}, w .r1, p 0) i .r2'
  ${If} $2 <> 0
    StrCpy $0 $1
  ${EndIf}

  ${Do}
    StrLen $2 $0
    StrCpy $1 $0 1 -1
    ${If} $2 <= 3
    ${OrIf} $1 != "\"
      ${Break}
    ${EndIf}
    StrCpy $0 $0 -1
  ${Loop}

  ; $3 = the part tried so far, $4 = what was cut off its end
  StrCpy $3 $0
  StrCpy $4 ""
  ${Do}
    System::Call 'kernel32::GetLongPathNameW(w r3, w .r1, i ${NSIS_MAX_STRLEN}) i .r2'
    ${If} $2 <> 0
      StrCpy $0 "$1$4"
      ${Break}
    ${EndIf}
    ; cut the last name off: $5 = the position of its backslash
    StrLen $5 $3
    ${Do}
      IntOp $5 $5 - 1
      StrCpy $2 $3 1 $5
      ${If} $2 == "\"
      ${OrIf} $5 <= 2
        ${Break}
      ${EndIf}
    ${Loop}
    ${If} $5 <= 2
      ${Break}
    ${EndIf}
    StrCpy $2 $3 "" $5
    StrCpy $4 "$2$4"
    StrCpy $3 $3 $5
  ${Loop}

  Pop $5
  Pop $4
  Pop $3
  Pop $2
  Pop $1
  Exch $0
FunctionEnd

; Stack: a default data folder (normalised; may be empty). Reads the pointer
; beside it into $troskovnikDataDirMoved and $troskovnikDataDirPrev, unless an earlier
; call already found one. A missing file or key leaves them empty.
Function ${TROSKOVNIK_UN}TroskovnikReadLocation
  Exch $0
  Push $1
  ${If} $0 != ""
  ${AndIf} $troskovnikDataDirMoved == ""
  ${AndIf} ${FileExists} "$0${TROSKOVNIK_LOCATION_SUFFIX}"
    ReadINIStr $1 "$0${TROSKOVNIK_LOCATION_SUFFIX}" "${TROSKOVNIK_LOCATION_SECTION}" "dataDir"
    ${If} $1 != ""
      Push $1
      Call ${TROSKOVNIK_UN}TroskovnikNormalizePath
      Pop $troskovnikDataDirMoved
    ${EndIf}
    ReadINIStr $1 "$0${TROSKOVNIK_LOCATION_SUFFIX}" "${TROSKOVNIK_LOCATION_SECTION}" "previousDataDir"
    ${If} $1 != ""
      Push $1
      Call ${TROSKOVNIK_UN}TroskovnikNormalizePath
      Pop $troskovnikDataDirPrev
    ${EndIf}
    ClearErrors
  ${EndIf}
  Pop $1
  Pop $0
FunctionEnd

; Sets $troskovnikDataDir and $troskovnikDataDirAlt. The application reads the
; LOCALAPPDATA environment variable (src/app-paths.ts), so that is the first
; answer; Windows' own answer for the current user is kept as a second one
; when the two differ. Both are empty when neither is known. Also sets
; $troskovnikDataDirMoved and $troskovnikDataDirPrev from the pointer that "Move data
; folder" leaves beside the default folder; both are empty for an install
; that never moved its data.
Function ${TROSKOVNIK_UN}TroskovnikFindDataDir
  Push $0
  Push $1
  StrCpy $troskovnikDataDir ""
  StrCpy $troskovnikDataDirAlt ""
  StrCpy $troskovnikDataDirMoved ""
  StrCpy $troskovnikDataDirPrev ""

  ReadEnvStr $0 LOCALAPPDATA
  ${If} $0 != ""
    Push "$0\${TROSKOVNIK_DATA_DIR_NAME}"
    Call ${TROSKOVNIK_UN}TroskovnikNormalizePath
    Pop $troskovnikDataDir
  ${EndIf}

  ; CSIDL_LOCAL_APPDATA, whatever SetShellVarContext says
  StrCpy $0 ""
  System::Call 'shell32::SHGetFolderPathW(p 0, i 0x1c, p 0, i 0, w .r0) i .r1'
  ${If} $1 == 0
  ${AndIf} $0 != ""
    Push "$0\${TROSKOVNIK_DATA_DIR_NAME}"
    Call ${TROSKOVNIK_UN}TroskovnikNormalizePath
    Pop $0
    ${If} $troskovnikDataDir == ""
      StrCpy $troskovnikDataDir $0
    ${ElseIf} $troskovnikDataDir != $0
      StrCpy $troskovnikDataDirAlt $0
    ${EndIf}
  ${EndIf}

  Push $troskovnikDataDir
  Call ${TROSKOVNIK_UN}TroskovnikReadLocation
  Push $troskovnikDataDirAlt
  Call ${TROSKOVNIK_UN}TroskovnikReadLocation

  Pop $1
  Pop $0
FunctionEnd

; Stack: A, B (both normalised; B on top) -> how folder A stands to folder B:
; "same", "inside" (A is under B), "contains" (B is under A) or "" (apart, or
; either is unknown). Names compare without regard to case, as Windows does.
Function ${TROSKOVNIK_UN}TroskovnikRelation
  Exch $1
  Exch
  Exch $0
  Push $2
  Push $3
  Push $4

  StrCpy $4 ""
  ${If} $0 != ""
  ${AndIf} $1 != ""
    ${If} $0 == $1
      StrCpy $4 "same"
    ${Else}
      ; compare whole names: "C:\a\Troskovnik" is not inside "C:\a\Mon"
      StrCpy $2 $0 1 -1
      ${If} $2 != "\"
        StrCpy $0 "$0\"
      ${EndIf}
      StrCpy $2 $1 1 -1
      ${If} $2 != "\"
        StrCpy $1 "$1\"
      ${EndIf}
      StrLen $2 $1
      StrCpy $3 $0 $2
      ${If} $3 == $1
        StrCpy $4 "inside"
      ${Else}
        StrLen $2 $0
        StrCpy $3 $1 $2
        ${If} $3 == $0
          StrCpy $4 "contains"
        ${EndIf}
      ${EndIf}
    ${EndIf}
  ${EndIf}

  ; The stack holds, from the top: $4, $3, $2, the caller's $0, the caller's
  ; $1. Both registers go back to the caller as they were, and the answer is
  ; left on the stack. (Restoring them crosswise, as this once did, made
  ; every comparison after the first in TroskovnikRelationToData compare the
  ; wrong folder.)
  StrCpy $0 $4
  Pop $4
  Pop $3
  Pop $2
  Exch $0
  Exch
  Pop $1
FunctionEnd

; In TroskovnikRelationToData: $0 = the folder, $1 = the answer so far. Tries one
; more data folder while there is no answer yet.
!macro troskovnikTryRelation CANDIDATE
  ${If} $1 == ""
    Push $0
    Push ${CANDIDATE}
    Call ${TROSKOVNIK_UN}TroskovnikRelation
    Pop $1
    ${If} $1 != ""
      StrCpy $troskovnikDataDirHit ${CANDIDATE}
    ${EndIf}
  ${EndIf}
!macroend

; Stack: folder -> how it stands to a folder that holds the person's data, as
; TroskovnikRelation says: the default data folder (either answer for it), the
; folder the data was moved to, or the copy a move left behind. Sets
; $troskovnikDataDirHit to the one it found, and the variables TroskovnikFindDataDir
; sets.
Function ${TROSKOVNIK_UN}TroskovnikRelationToData
  Exch $0
  Push $1
  Call ${TROSKOVNIK_UN}TroskovnikFindDataDir
  Push $0
  Call ${TROSKOVNIK_UN}TroskovnikNormalizePath
  Pop $0
  StrCpy $troskovnikDataDirHit ""
  StrCpy $1 ""
  !insertmacro troskovnikTryRelation $troskovnikDataDir
  !insertmacro troskovnikTryRelation $troskovnikDataDirAlt
  !insertmacro troskovnikTryRelation $troskovnikDataDirMoved
  !insertmacro troskovnikTryRelation $troskovnikDataDirPrev
  StrCpy $0 $1
  Pop $1
  Exch $0
FunctionEnd

; ---------------------------------------------------------------------------
; Installer: where Troskovnik may be installed
; ---------------------------------------------------------------------------

!ifndef BUILD_UNINSTALLER

; Stack: folder -> why Troskovnik must not be installed there: "data", "notempty"
; or "" when it may.
;
; "data": the folder is, contains, or is inside %LOCALAPPDATA%\Troskovnik, or
; the folder the data was moved to, or the copy a move left behind. The
; uninstaller deletes the installation folder with everything in it, on every
; update as well as on an uninstall, so this is the one way the installer
; could destroy the person's financial data. The directory page appends the
; product name to whatever is chosen, so choosing %LOCALAPPDATA% itself yields
; exactly the data folder.
;
; "notempty": the folder exists, holds something, and is not a Troskovnik
; installation, finished or interrupted. The same deletion would take those
; files with it; and a data folder reached under another name (a junction, a
; mapped drive) is refused here by its contents.
Function TroskovnikInstDirProblem
  Exch $0
  Push $1
  Push $2
  Push $3

  StrCpy $3 ""
  Push $0
  Call TroskovnikRelationToData
  Pop $1
  ${If} $1 != ""
    StrCpy $3 "data"
  ${ElseIf} ${FileExists} "$0\*.*"
  ; (the template's APP_EXECUTABLE_FILENAME and UNINSTALL_FILENAME, which
  ; are not defined yet where this file is included)
  ${AndIfNot} ${FileExists} "$0\${PRODUCT_FILENAME}.exe"
  ${AndIfNot} ${FileExists} "$0\Uninstall ${PRODUCT_FILENAME}.exe"
  ${AndIfNot} ${FileExists} "$0\${TROSKOVNIK_PARTIAL_FILE}"
    FindFirst $1 $2 "$0\*.*"
    ${DoWhile} $2 != ""
      ${If} $2 != "."
      ${AndIf} $2 != ".."
        StrCpy $3 "notempty"
        ${Break}
      ${EndIf}
      FindNext $1 $2
    ${Loop}
    FindClose $1
  ${EndIf}

  StrCpy $0 $3
  Pop $3
  Pop $2
  Pop $1
  Exch $0
FunctionEnd

!macro troskovnikDefineVerifyInstDir
  ; Runs each time the folder on the directory page changes; Abort greys out
  ; Next. The page's own text says which folders are refused. This is a
  ; convenience: the check that decides is troskovnikRefuseBadInstDir, which also
  ; covers a silent install and /D=.
  Function .onVerifyInstDir
    Push $0
    Push $1
    ; The folder the installation would use: the template's instFilesPre
    ; appends the product name unless the path already contains it.
    StrCpy $1 $INSTDIR
    ${StrContains} $0 "${APP_FILENAME}" $1
    ${If} $0 == ""
      StrCpy $1 "$1\${APP_FILENAME}"
    ${EndIf}
    Push $1
    Call TroskovnikInstDirProblem
    Pop $0
    ${If} $0 != ""
      Pop $1
      Pop $0
      Abort
    ${EndIf}
    Pop $1
    Pop $0
  FunctionEnd
!macroend

!macro troskovnikRefuseBadInstDir
  Push $INSTDIR
  Call TroskovnikInstDirProblem
  Pop $R0
  ${If} $R0 == "data"
    MessageBox MB_OK|MB_ICONSTOP "${TROSKOVNIK_TXT_DIR_IS_DATA}" /SD IDOK
    SetErrorLevel 2
    Quit
  ${ElseIf} $R0 == "notempty"
    MessageBox MB_OK|MB_ICONSTOP "${TROSKOVNIK_TXT_DIR_NOT_EMPTY}" /SD IDOK
    SetErrorLevel 2
    Quit
  ${EndIf}
!macroend

; The template's install section starts with `SetDetailsPrint none` in an
; interactive run, which leaves the list empty even when it is shown. This
; runs right after that (customCheckAppRunning is the section's first hook)
; and turns it back on, so the list carries the template's own lines
; ("Extract: app-64.7z", the shortcuts) and the ones below.
!macro troskovnikShowDetails
  ${IfNot} ${Silent}
    SetDetailsPrint both
  ${EndIf}
  DetailPrint "${TROSKOVNIK_TXT_CHECKING}"
!macroend

!endif ; installer

; ---------------------------------------------------------------------------
; Both: stop a running Troskovnik before its files are touched
; ---------------------------------------------------------------------------

; Nothing here needs to know where the data folder is: `Troskovnik.exe --quit`
; resolves it as every launch does (TROSKOVNIK_DATA_DIR, the pointer of a moved
; folder, the default), so it reaches the running application, and a
; PostgreSQL left behind, wherever the data was moved to.
;
; First the clean way: `Troskovnik.exe --quit` asks the running application to
; stop its frontend, backend and PostgreSQL, and returns when that process has
; gone; when none is running it shuts down a PostgreSQL that a killed Troskovnik
; left behind (src/electron-main.ts). Then electron-builder's own machinery
; as the fallback: FIND_PROCESS and KILL_PROCESS look for, and terminate, the
; processes whose executable is under $INSTDIR (through PowerShell; without
; PowerShell they go by the image name Troskovnik.exe for the current user).
; Terminating is a crash stop for PostgreSQL, which recovers from it on the
; next start, so it comes last and, in an interactive run, only after asking.
!macro troskovnikStopRunningApp
  System::Call 'kernel32::GetCurrentProcessId() i .s'
  Pop $pid

  ; Not in a folder an interrupted Setup left behind: without the rest of its
  ; files that Troskovnik.exe may not return. Setup writes the uninstaller only
  ; after unpacking has passed, so a folder that has one is a finished
  ; installation, even if the mark could not be deleted.
  ${If} ${FileExists} "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
    ${If} ${FileExists} "$INSTDIR\${UNINSTALL_FILENAME}"
    ${OrIfNot} ${FileExists} "$INSTDIR\${TROSKOVNIK_PARTIAL_FILE}"
      DetailPrint "$(appClosing)"
      nsExec::Exec /TIMEOUT=${TROSKOVNIK_QUIT_TIMEOUT_MS} '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" --quit'
      Pop $R0 ; its exit code, "timeout" or "error": the look below decides
    ${EndIf}
  ${EndIf}

  !insertmacro IS_POWERSHELL_AVAILABLE
  StrCpy $R1 0
  troskovnik_look:
    !insertmacro FIND_PROCESS "${APP_EXECUTABLE_FILENAME}" $R0
    ${If} $R0 == 0
      IntOp $R1 $R1 + 1
      ${If} $R1 <= ${TROSKOVNIK_SETTLE_TRIES}
        Sleep 1000
        Goto troskovnik_look
      ${EndIf}
      IntOp $R2 ${TROSKOVNIK_SETTLE_TRIES} + 1
      ${If} $R1 == $R2
      ${AndIfNot} ${isUpdated}
        MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION "$(appRunning)" /SD IDOK IDOK troskovnik_terminate
        SetErrorLevel 2
        Quit
      ${EndIf}
      troskovnik_terminate:
      IntOp $R2 ${TROSKOVNIK_SETTLE_TRIES} + ${TROSKOVNIK_KILL_TRIES}
      ${If} $R1 > $R2
        MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "$(appCannotBeClosed)" /SD IDCANCEL IDRETRY troskovnik_again
        SetErrorLevel 2
        Quit
        troskovnik_again:
        IntOp $R1 ${TROSKOVNIK_SETTLE_TRIES} + 1
      ${EndIf}
      !insertmacro KILL_PROCESS "${APP_EXECUTABLE_FILENAME}" 1
      Sleep 1000
      Goto troskovnik_look
    ${EndIf}
!macroend

; ---------------------------------------------------------------------------
; The hooks
; ---------------------------------------------------------------------------

!macro customHeader
  !ifndef BUILD_UNINSTALLER
    !insertmacro troskovnikDefineVerifyInstDir
    ; The template's common.nsh says `nevershow`; this comes after it, and
    ; the last one wins. With thousands of files and no visible progress,
    ; the installer looked stalled for minutes: the list shows
    ; what it is doing, and troskovnikShowDetails says what the long quiet
    ; stretch is.
    ShowInstDetails show
  !endif
!macroend

!macro customInit
  ; A per-machine install runs elevated, possibly as another account, whose
  ; %LOCALAPPDATA% is not the one that holds the person's data.
  ${If} $installMode == "all"
    MessageBox MB_OK|MB_ICONSTOP "${TROSKOVNIK_TXT_PER_USER_ONLY}" /SD IDOK
    SetErrorLevel 2
    Quit
  ${EndIf}
!macroend

!macro customInstallMode
  StrCpy $isForceCurrentInstall "1"
!macroend

!macro customCheckAppRunning
  !ifndef BUILD_UNINSTALLER
    !insertmacro troskovnikShowDetails
    !insertmacro troskovnikRefuseBadInstDir
  !endif
  !insertmacro troskovnikStopRunningApp
  !ifndef BUILD_UNINSTALLER
    ; Here because it has to come after the template's macro of that name is
    ; defined, and this hook is the first thing in the section that is.
    !include "${BUILD_RESOURCES_DIR}\extract-in-place.nsh"
    DetailPrint "${TROSKOVNIK_TXT_UNPACKING}"
  !endif
!macroend

!macro customInstall
  DetailPrint "${TROSKOVNIK_TXT_INSTALLED}"
!macroend

!macro customUnInstall
  ; The last line of defence for the data: never delete an installation
  ; folder that is, or contains, the data folder, or that holds a database.
  ; Such an installation predates the installer's own refusal or was reached
  ; under another name. The installer treats this exit code as a failed
  ; uninstall and stops, so an update fails safe as well.
  Push $INSTDIR
  Call un.TroskovnikRelationToData
  Pop $R0
  ${If} $R0 == "same"
  ${OrIf} $R0 == "contains"
  ${OrIf} ${FileExists} "$INSTDIR\pgdata\PG_VERSION"
    MessageBox MB_OK|MB_ICONSTOP "${TROSKOVNIK_TXT_UNINSTALL_HOLDS_DATA}" /SD IDOK
    SetErrorLevel 2
    Quit
  ${EndIf}

  ${IfNot} ${isUpdated}
    ; The application registers troskovnik:// itself on first run. Remove the
    ; registration when it points at the executable being removed.
    ReadRegStr $R0 HKCU "Software\Classes\troskovnik\shell\open\command" ""
    StrLen $R1 '"$INSTDIR\${APP_EXECUTABLE_FILENAME}"'
    StrCpy $R2 $R0 $R1
    ${If} $R2 == '"$INSTDIR\${APP_EXECUTABLE_FILENAME}"'
      DeleteRegKey HKCU "Software\Classes\troskovnik"
    ${EndIf}

    ; The copy of the installer that electron-builder keeps for updates.
    !ifdef APP_INSTALLER_STORE_FILE
      Push $R3
      System::Call 'shell32::SHGetFolderPathW(p 0, i 0x1c, p 0, i 0, w .R3) i .R0'
      ${If} $R0 == 0
      ${AndIf} $R3 != ""
        Delete "$R3\${APP_INSTALLER_STORE_FILE}"
        RMDir /r "$R3\${APP_PACKAGE_NAME}-updater\pending"
        RMDir "$R3\${APP_PACKAGE_NAME}-updater"
      ${EndIf}
      Pop $R3
    !endif
  ${EndIf}
!macroend

!macro customUnInstallSection
  ; The checkbox: an optional section, unticked (/o), on the uninstaller's
  ; components page. NSIS runs it only when it is ticked, and never in a
  ; silent run, where nothing can tick it.
  Section /o "un.${TROSKOVNIK_TXT_REMOVE_DATA}"
    Call un.TroskovnikRemoveData
  SectionEnd

  ; A silent uninstall keeps the data unless it is run with --remove-data.
  Section "-un.TroskovnikRemoveDataSwitch"
    ${GetParameters} $R0
    ClearErrors
    ${GetOptions} $R0 "${TROSKOVNIK_REMOVE_DATA_SWITCH}" $R1
    ${IfNot} ${Errors}
      Call un.TroskovnikRemoveData
    ${EndIf}
  SectionEnd

  Function un.TroskovnikRemoveData
    ; An update runs the old uninstaller; it must never remove data, whatever
    ; else it was asked.
    ${If} ${isUpdated}
      Return
    ${EndIf}
    Push $0
    Push $1
    Call un.TroskovnikFindDataDir
    Push $troskovnikDataDir
    Call un.TroskovnikRemoveDataFolder
    Push $troskovnikDataDirAlt
    Call un.TroskovnikRemoveDataFolder
    ; A data folder that was moved, and the copy the move left behind.
    Push $troskovnikDataDirMoved
    Call un.TroskovnikRemoveMovedFolder
    Push $troskovnikDataDirPrev
    Call un.TroskovnikRemoveMovedFolder
    ; With the data gone, the record of where it was goes too: left behind,
    ; it would stop a later installation from starting.
    ${If} $troskovnikDataDir != ""
      Delete "$troskovnikDataDir${TROSKOVNIK_LOCATION_SUFFIX}"
      Delete "$troskovnikDataDir${TROSKOVNIK_JOURNAL_SUFFIX}"
    ${EndIf}
    ${If} $troskovnikDataDirAlt != ""
      Delete "$troskovnikDataDirAlt${TROSKOVNIK_LOCATION_SUFFIX}"
      Delete "$troskovnikDataDirAlt${TROSKOVNIK_JOURNAL_SUFFIX}"
    ${EndIf}
    Pop $1
    Pop $0
  FunctionEnd

  ; Stack: folder. A moved data folder is wherever the person chose, under
  ; whatever name, so it is recognised by what it holds, and only what the
  ; application created in it is deleted (OWNED_TOP_LEVEL and TOMBSTONE_FILE
  ; in src/move/layout.ts): a file the person put there stays, and the folder
  ; with it. The two things that identify the folder go last, so a deletion
  ; that is interrupted can be repeated. Does nothing for anything else.
  ; Databases that were put aside go too (isSetAsideDatabase, same file).
  Function un.TroskovnikRemoveMovedFolder
    Exch $0
    Push $1
    StrLen $1 $0
    ${If} $1 > 3
    ${AndIf} ${FileExists} "$0\config.json"
    ${AndIf} ${FileExists} "$0\pgdata\${TROSKOVNIK_INIT_MARKER}"
      SetOutPath $TEMP
      RMDir /r "$0\backups"
      RMDir /r "$0\attachments"
      RMDir /r "$0\logs"
      RMDir /r "$0\shell"
      RMDir /r "$0\tls"
      Delete "$0\moved-elsewhere.json"
      Delete "$0\recovery-reminder.json"
      Delete "$0\backup-copies.json"
      Push "$0"
      Push "pgdata.damaged-"
      Call un.TroskovnikRemoveSetAside
      Push "$0"
      Push "pgdata.incomplete-"
      Call un.TroskovnikRemoveSetAside
      Delete "$0\pgdata.initdb-password"
      RMDir /r "$0\pgdata"
      Delete "$0\config.json"
      RMDir "$0"
    ${EndIf}
    Pop $1
    Pop $0
  FunctionEnd

  ; Stack: prefix, folder. Deletes the folders in it named by the prefix and a
  ; time of ${TROSKOVNIK_ASIDE_TIME_LENGTH} characters, as in
  ; "pgdata.damaged-20261228T120514697Z". Another length is not the
  ; application's name, so it stays.
  Function un.TroskovnikRemoveSetAside
    Exch $0
    Exch
    Exch $1
    Push $2
    Push $3
    Push $4
    Push $5
    StrLen $4 $0
    IntOp $4 $4 + ${TROSKOVNIK_ASIDE_TIME_LENGTH}
    FindFirst $2 $3 "$1\$0*"
    ${DoWhile} $3 != ""
      StrLen $5 $3
      ${If} $5 = $4
        RMDir /r "$1\$3"
      ${EndIf}
      FindNext $2 $3
    ${Loop}
    FindClose $2
    Pop $5
    Pop $4
    Pop $3
    Pop $2
    Pop $1
    Pop $0
  FunctionEnd

  ; Stack: folder. Deletes it when it is a folder of the expected name below
  ; a drive and a parent ("X:\a\Troskovnik" at the least), and does nothing for
  ; anything else, an empty string included.
  Function un.TroskovnikRemoveDataFolder
    Exch $0
    Push $1
    Push $2
    StrLen $1 "\${TROSKOVNIK_DATA_DIR_NAME}"
    StrCpy $2 $0 "" -$1
    StrLen $1 $0
    ${If} $2 == "\${TROSKOVNIK_DATA_DIR_NAME}"
    ${AndIf} $1 > 12
    ${AndIf} ${FileExists} "$0\*.*"
      SetOutPath $TEMP
      RMDir /r "$0"
    ${EndIf}
    Pop $2
    Pop $1
    Pop $0
  FunctionEnd
!macroend
