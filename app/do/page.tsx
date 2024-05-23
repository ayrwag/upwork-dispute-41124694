// app/do/page.tsx
import { redirect } from 'next/navigation';

const DailyOutlookRedirect = () => {
    redirect('/do/form');
    return null;
};

export default DailyOutlookRedirect;
