using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Extensions
{
    public static class StringExtensions
    {
        public static int WordCount(this string value)
        {
            return value.Split(' ',
                StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }
}
