'use client';

import Image from "next/image";
import { RaceProps, Race } from '@/app/lib/types';

export default function RaceFrame({ title, opt, race, url }: RaceProps) {

  return (
    <>
      <div className="justify-center text-4xl text-stone-800 font-bold text-shadow-lg">
        {title}
      </div>

      <div className="border-t-2 border-stone-700 w-full"></div>
      <div className='flex flex-wrap gap-4 w-full'>

        {race.map((item: Race, idx) => {

          return (
            <div key={item.name} className='flex flex-row text-stone-800 items-start p-4 gap-2 shadow flex-1' >
              <div className='flex w-40 justify-center'>
                <Image
                  className={`rounded-4xl`}
                  src={`${url}/races${item.imageData.src}`}
                  alt={item.name}
                  width={item.imageData.w}
                  height={item.imageData.h}
                />
              </div>

              <div className='flex flex-col'>
                <div >
                  {item.name}
                </div>

                <div className='flex flex-row gap-2'>
                  <div >
                    {item.distance}
                  </div>

                  {opt && <div>
                    {item.time.hours !== 0 && `${item.time.hours}:`} {item.time.minutes !== 0 && `${item.time.minutes}:${item.time.seconds}`}
                  </div>}
                </div>

                <div >
                  {item.date.month}/{item.date.day}/{item.date.year}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  )
}