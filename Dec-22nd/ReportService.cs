using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class ReportService
    {
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }
}