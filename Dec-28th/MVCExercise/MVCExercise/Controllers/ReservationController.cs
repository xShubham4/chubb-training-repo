using Microsoft.AspNetCore.Mvc;

namespace MVCExercise.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Book()
        {
            TempData["Message"] = "Your booking is confirmed!";
            ViewData["HotelName"] = "Grand Palace";
            ViewBag.RoomType = "Deluxe";

            return RedirectToAction("Confirmation");
        }

        public IActionResult Confirmation()
        {
            return View();
        }
    }
}