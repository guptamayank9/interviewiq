import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import "./tour.css";

export const startDashboardTour = () => {
  const tour = driver({
    showProgress: true,
    overlayOpacity: 0.75,
    stagePadding: 8,
    stageRadius: 16,
    nextBtnText: "Next",
    prevBtnText: "Back",
    doneBtnText: "Got it",
    onDestroyed: () => localStorage.setItem("dashboardTourDone", "1"),
    steps: [
      {
        element: "#new-interview-card",
        popover: {
          title: "Start here",
          description: "Upload your resume, pick a role, and begin a mock interview.",
          side: "bottom",
          align: "start",
        },
      },
      {
        element: "#past-interviews",
        popover: {
          title: "Your reports",
          description: "Every scored interview shows up here. Open one to see feedback.",
          side: "top",
        },
      },
      {
        element: "#profile-menu",
        popover: {
          title: "Your account",
          description: "Sign out or manage your account from here.",
          side: "left",
        },
      },
    ],
  });

  tour.drive();
};