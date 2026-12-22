using System;

namespace ConsoleApp2
{
    interface IFileStorage
    {
        void Save(string fileName);
        void Delete(string fileName);
    }

    class LocalFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved to local storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from local storage");
        }
    }

    class AzureFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved to Azure storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from Azure storage");
        }
    }

    class AwsFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved to AWS storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from AWS storage");
        }
    }

    class FileManager
    {
        public void Upload(IFileStorage storage, string fileName)
        {
            storage.Save(fileName);
        }

        public void Upload(IFileStorage storage, string[] fileNames)
        {
            foreach (string fileName in fileNames)
            {
                storage.Save(fileName);
            }
        }
    }
}