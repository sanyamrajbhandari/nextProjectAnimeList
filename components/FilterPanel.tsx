"use client"

import { FORMAT_OPTIONS, GENRES, SORT_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { SearchFilters } from "@/types/anime";
import { useRouter } from "next/navigation";
import React from "react";

const fieldClass =
  "mt-1 w-full rounded-md border border-line bg-surface-2 px-3 py-2 text-sm text-white outline-none focus:border-brand ";

type SelectProps = {
  label: string;
  name: string;
  value: string;
  options: readonly { value: string; label: string }[];
  allLabel?: string;
};

// Conponent for our select dropdowns
function Select({ label, name, value, options, allLabel }: SelectProps) {
  return (
    <label className="block text-xs text-muted">
      {label}
      <select name={name} defaultValue={value} className={fieldClass}>
        {allLabel && <option value="">{allLabel}</option>}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
export const FilterPanel = ({ filters }: { filters: SearchFilters }) => {

  const router = useRouter();


  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    //stop the browser from reloading the page
    event.preventDefault();

    console.log("the form is submnitted")
    //FormData reads every input that has "name" attribute
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();

    console.log(formData.keys)

    for (const [key,value] of formData.entries()){
      //only keepfilters the user actually filled (non empty filter, so the url stays short
      if(typeof value === "string" && value.trim()!=="") params.set(key,value.trim())
    }
    
    const query = params.toString();
    router.push(query? `/?${query}`: "/")

  }
  return (
    <aside className="order-first self-start bg-surface p-4 border border-line rounded-lg lg:sticky lg:top-20 lg:order-0 ">
      <h1 className="mb-4 border-l-2            border-brand text-sm font-semibold pl-3">
        {" "}
        Advanced search
      </h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-xs text-muted">
          Search
          <input
            name="search"
            defaultValue={filters.search}
            placeholder="Search anime..."
            className={fieldClass}
          />
        </label>

        <Select
          label="Genre"
          name="genre"
          value={filters.genre}
          allLabel="Any Genre"
          options={GENRES.map((g) => ({ value: g, label: g }))}
        />


        <Select 
        label="Status"
        name="status"
        value={filters.status}
        allLabel="Any Status"
        options ={STATUS_OPTIONS}
        />

        <Select 
        label="Type"
        name="format"
        value={filters.format}
        allLabel="Any Type"
        options ={FORMAT_OPTIONS}
        />

        <Select 
        label="Sort by"
        name="sort"
        value={filters.sort}
        options ={SORT_OPTIONS}
        />

        {/* Buttons for submitting and resetting filters*/}

        <button type="submit" className="w-full bg-brand text-black rounded-md py-2 text-sm font-semibold transition hover:brightness-110 cursor-pointer">
          Filter Search
        </button>

        <button type="button" onClick={()=> router.push("/")
        }
        
        className="w-full rounded-md border border-line py-2 text-sm text-muted transtion hover:text-white cursor-pointer">
          Reset
        </button>
      </form>
    </aside>
  );
};
