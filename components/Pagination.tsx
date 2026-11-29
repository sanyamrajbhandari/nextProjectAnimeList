import { useRouter, useSearchParams } from "next/navigation";

import React from "react";

function Pagination({ page, hasNext }: { page: number; hasNext: boolean }) {

    const router = useRouter();
    const searchParams = useSearchParams();

    function goToPage(newPage: number){

    //Copy the current filters, then only change the page number
    const params = new URLSearchParams(searchParams.toString());
    params.set("page",String(newPage));
    router.push(`/?${params.toString()}`);
    window.scrollTo({top:0, behavior:"smooth"});
    }

    const buttonClass = "border border-line rounded-md px-4 py-2 text-sm hover:border-brand hover:text-brand cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-inherit"
  return (
    <div className="mt-8 pb-10 flex justify-center items-center gap-4">

        <button className={buttonClass} onClick={() => goToPage(page-1)} disabled={page<=1}>
          « Previous
        </button>

        <p>Page {page}</p>

        <button className={buttonClass} onClick={() => goToPage(page+1)} disabled={!hasNext}>
            Next »
        </button>
    </div>
  )
}

export default Pagination;
