import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { CreateTaxRateDto } from "./dto/create-tax-rate.dto";
import { UpdateTaxRateDto } from "./dto/update-tax-rate.dto";
import { TaxRatesService, TaxRateView } from "./tax-rates.service";

/** A person's own tax and contribution rates; not for delegates or PATs. */
@ApiTags("Tax rates")
@Controller("tax-rates")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class TaxRatesController {
  constructor(private readonly taxRates: TaxRatesService) {}

  @Get()
  @ApiOperation({
    summary: "List the caller's rates (seeds the Serbian defaults first time)",
  })
  @ApiResponse({ status: 200, description: "By code, payer and start date" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  list(@Request() req): Promise<TaxRateView[]> {
    return this.taxRates.list(req.user.id);
  }

  @Post()
  @ApiOperation({ summary: "Add a rate" })
  @ApiResponse({ status: 201, description: "The stored rate" })
  @ApiResponse({ status: 400, description: "Malformed" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiResponse({ status: 409, description: "Same code, payer and start date" })
  create(@Request() req, @Body() dto: CreateTaxRateDto): Promise<TaxRateView> {
    return this.taxRates.create(req.user.id, dto);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Change a rate" })
  @ApiParam({ name: "id", description: "Tax rate ID" })
  @ApiResponse({ status: 200, description: "The stored rate" })
  @ApiResponse({ status: 400, description: "Malformed" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiResponse({ status: 404, description: "Not one of the caller's" })
  @ApiResponse({ status: 409, description: "Same code, payer and start date" })
  update(
    @Request() req,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateTaxRateDto,
  ): Promise<TaxRateView> {
    return this.taxRates.update(req.user.id, id, dto);
  }

  @Delete(":id")
  @HttpCode(204)
  @ApiOperation({ summary: "Delete a rate" })
  @ApiParam({ name: "id", description: "Tax rate ID" })
  @ApiResponse({ status: 204, description: "Deleted" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiResponse({ status: 404, description: "Not one of the caller's" })
  async remove(
    @Request() req,
    @Param("id", ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.taxRates.remove(req.user.id, id);
  }
}
