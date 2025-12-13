
import { pastRaces, futureRaces } from '@/app/lib/data';
import RaceFrame from '@/app/components/raceFrame';


export default function RacesPage() {
  const url = process.env.BLOB_URL || "";

  return (
    <div className="flex min-h-screen items-center justify-center font-sans w-full">
      <main className="flex min-h-screen w-full flex-col items-center p-4 sm:items-start gap-4">
        <div className="flex flex-col items-center gap-4 w-full">
          <RaceFrame title="Future Races" opt={false} race={futureRaces} url={url}/>
          <RaceFrame title="Past Races" opt={true} race={pastRaces} url={url}/>                
        </div>
      </main>
    </div>
  );
}

