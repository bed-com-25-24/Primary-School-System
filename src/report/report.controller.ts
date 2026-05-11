// report.controller.ts
import { Controller, Get, Post, Body, Param, ParseIntPipe, Query, Res, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ReportService } from './report.service';
import { GenerateBatchReportDto } from './dto/generate-report.dto';
import type { Response } from 'express';

@ApiTags('Reports')
@Controller('reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) { }

  // POST /api/v1/reports/generate
  @Post('generate')
  @ApiOperation({ summary: 'Generate end-of-term report cards for all students in each class' })
  generate(@Body() generateDto: GenerateBatchReportDto) {
    return this.reportService.generateFromData(generateDto.class, generateDto.term);
  }

  // GET /api/v1/reports/student/:id
  @Get('student/:id')
  @ApiOperation({ summary: 'Download the PDF report card for a specific student for a given term' })
  @ApiParam({ name: 'id', description: 'Student ID' })
  @ApiQuery({ name: 'term', description: 'Term to generate report for' })
  async getStudentReports(@Param('id', ParseIntPipe) id: number, @Query('term', ParseIntPipe) term: number, @Res() res: Response) {
    if (!term) throw new BadRequestException('term query parameter is required');
    const buffer = await this.reportService.generateStudentReportPdf(id, term);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=student_${id}_term_${term}_report.pdf`,
      'Content-Length': buffer.length,
    });

    res.end(buffer);
  }

  // GET /api/v1/reports/class/:class
  @Get('class/:class')
  @ApiOperation({ summary: 'Download a consolidated PDF grade record for an entire class' })
  @ApiParam({ name: 'class', description: 'Class Name or ID' })
  @ApiQuery({ name: 'term', description: 'Term to generate report for' })
  async getClassReports(@Param('class') className: string, @Query('term', ParseIntPipe) term: number, @Res() res: Response) {
    if (!term) throw new BadRequestException('term query parameter is required');
    const buffer = await this.reportService.generateClassReportPdf(className, term);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=class_${className}_term_${term}_report.pdf`,
      'Content-Length': buffer.length,
    });

    res.end(buffer);
  }

  // GET /api/v1/reports/class/:class/overview
  @Get('class/:class/overview')
  @ApiOperation({ summary: 'Retrieve a summary report of class performance including averages and rankings' })
  @ApiParam({ name: 'class', description: 'Class Name or ID' })
  getClassOverview(@Param('class') className: string) {
    return this.reportService.getClassOverview(className);
  }
}

