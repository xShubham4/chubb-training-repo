using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Calculator
    {
        public int Add(int a, int b)
        {
            return a + b;
        }

        public int Add(int a, int b, int c)
        {
            return a + b + c;
        }

        public double Add(double a, double b)
        {
            return a + b;
        }
        public int Sub(int a, int b)
        {
            return a - b;
        }

        public int Sub(int a, int b, int c)
        {
            return a - b - c;
        }

        public double Sub(double a, double b)
        {
            return a - b;
        }

        public int Mul(int a, int b)
        {
            return a * b;
        }

        public int Mul(int a, int b, int c)
        {
            return a * b * c;
        }

        public double Mul(double a, double b)
        {
            return a * b;
        }

        public int Div(int a, int b)
        {
            return a / b;
        }

        public int Div(int a, int b, int c)
        {
            return a / b / c;
        }

        public double Div(double a, double b)
        {
            return a / b;
        }
    }
}
