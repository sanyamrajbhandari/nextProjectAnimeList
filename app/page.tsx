import Image from "next/image";
import { searchAnime } from "@/lib/anilist";
import { getTitle } from "@/lib/format";
import { Suspense } from "react";
import BrowseView from "@/components/BrowseView";
export default async function Home() {

  const result = await searchAnime({
    search:"",
    genre:"",
    status:"",
    format:"",
    sort:"POPULARITY_DESC",
    page:1,
  })
  
  return (
    // <ul className="space-y-1">
    //     {result.media.map((anime)=>(
    //       <li key={anime.id}>{getTitle(anime)}</li>
    //     ))}
    // </ul>

    <Suspense fallback={null}>
      <BrowseView />
    </Suspense>
  );
}
