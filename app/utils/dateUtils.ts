import { format, isWithinInterval, subDays } from "date-fns";

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
      return format(date, 'EEEE');
    }
    return format(date, 'MM-dd-yyyy hh:mm a');
  };

export default formatDate;
