using System;
using System.Collections.Generic;

class TrainingSystem
{
    private Dictionary<string, HashSet<string>> courses = new Dictionary<string, HashSet<string>>();

    public void AddCourse(string courseName)
    {
        if (courses.ContainsKey(courseName))
        {
            Console.WriteLine($"Course {courseName} already exists.");
            return;
        }
        courses.Add(courseName, new HashSet<string>());
        Console.WriteLine($"Added course: {courseName}");
    }

    public void RegisterParticipant(string courseName, string participantName)
    {
        if (!courses.ContainsKey(courseName))
        {
            Console.WriteLine($"Course {courseName} not found.");
            return;
        }
        if (courses[courseName].Add(participantName))
            Console.WriteLine($"Registered {participantName} for {courseName}.");
        else
            Console.WriteLine($"{participantName} is already registered for {courseName}.");
    }

    public void RemoveParticipant(string courseName, string participantName)
    {
        if (!courses.ContainsKey(courseName))
        {
            Console.WriteLine($"Course {courseName} not found.");
            return;
        }
        if (courses[courseName].Remove(participantName))
            Console.WriteLine($"Removed {participantName} from {courseName}.");
        else
            Console.WriteLine($"{participantName} is not registered for {courseName}.");
    }

    private HashSet<string> GetUniqueParticipants()
    {
        HashSet<string> uniqueParticipants = new HashSet<string>();
        foreach (HashSet<string> participants in courses.Values)
        {
            uniqueParticipants.UnionWith(participants);
        }
        return uniqueParticipants;
    }

    public void DisplayUniqueParticipants()
    {
        Console.WriteLine($"Unique participants: {string.Join(", ", GetUniqueParticipants())}");
    }

    public void DisplayCommonParticipants(string firstCourse, string secondCourse)
    {
        if (!courses.ContainsKey(firstCourse) || !courses.ContainsKey(secondCourse))
        {
            Console.WriteLine("Course not found.");
            return;
        }
        HashSet<string> commonParticipants = new HashSet<string>(courses[firstCourse]);
        commonParticipants.IntersectWith(courses[secondCourse]);
        Console.WriteLine($"In both {firstCourse} and {secondCourse}: {string.Join(", ", commonParticipants)}");
    }

    public void DisplayParticipantsInAllCourses()
    {
        HashSet<string> commonParticipants = GetUniqueParticipants();
        foreach (HashSet<string> participants in courses.Values)
        {
            commonParticipants.IntersectWith(participants);
        }
        string result = commonParticipants.Count == 0 ? "None" : string.Join(", ", commonParticipants);
        Console.WriteLine($"In all courses: {result}");
    }

    public void DisplayCourseCounts()
    {
        foreach (KeyValuePair<string, HashSet<string>> course in courses)
        {
            Console.WriteLine($"{course.Key}: {course.Value.Count}");
        }
    }

    public void DisplayUniqueCount()
    {
        Console.WriteLine($"Total unique participants: {GetUniqueParticipants().Count}");
    }
}