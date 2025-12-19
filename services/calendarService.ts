import { WeeklyDietPlan, Meal } from "../types";

// Helper to format date to ICS format (YYYYMMDDTHHMMSS)
const formatICSDate = (date: Date): string => {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

export const generateICSFile = (plan: WeeklyDietPlan): string => {
  let icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//NutriPlan AI//Diet Calendar//PT-BR
CALSCALE:GREGORIAN
METHOD:PUBLISH
`;

  const today = new Date();
  // Start the plan from tomorrow
  const startDate = new Date(today);
  startDate.setDate(today.getDate() + 1);
  startDate.setHours(0, 0, 0, 0);

  plan.weeklyPlan.forEach((day, index) => {
    // Calculate the date for this specific day of the plan
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + index);

    day.meals.forEach((meal: Meal) => {
      // Parse suggested time (e.g., "08:00")
      const [hours, minutes] = meal.time ? meal.time.split(':').map(Number) : [8, 0];
      
      const eventStart = new Date(currentDate);
      eventStart.setHours(hours, minutes, 0);
      
      const eventEnd = new Date(eventStart);
      eventEnd.setMinutes(eventEnd.getMinutes() + 30); // Assume 30 min meal time

      icsContent += `BEGIN:VEVENT
UID:${Date.now()}-${index}-${hours}@nutriplan.app
DTSTAMP:${formatICSDate(new Date())}
DTSTART:${formatICSDate(eventStart)}
DTEND:${formatICSDate(eventEnd)}
SUMMARY:🍽️ ${meal.name}
DESCRIPTION:${meal.description} (${meal.calories} kcal)
STATUS:CONFIRMED
END:VEVENT
`;
    });
  });

  icsContent += "END:VCALENDAR";
  return icsContent;
};

export const downloadICS = (plan: WeeklyDietPlan) => {
  const content = generateICSFile(plan);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'minha_dieta_semanal.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};