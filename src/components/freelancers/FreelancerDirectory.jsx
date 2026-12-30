"use client";

import { useState } from "react";
import FreelancerCard from "./FreelancerCard";

const sorts = {
  rating: ["Best rated", (a, b) => (b.reviewCount ? b.rating : 0) - (a.reviewCount ? a.rating : 0)],
  low: ["Lowest rate", (a, b) => (a.hourlyRate || Infinity) - (b.hourlyRate || Infinity)],
  high: ["Highest rate", (a, b) => (b.hourlyRate || 0) - (a.hourlyRate || 0)],
};

export default function FreelancerDirectory({ freelancers }) {
  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [sort, setSort] = useState("rating");
  const skills = [...new Set(freelancers.flatMap((freelancer) => freelancer.skills))].sort();
  const keyword = search.trim().toLowerCase();
  const visible = freelancers
    .filter((person) => (!skill || person.skills.includes(skill)) && [person.name, person.title, ...person.skills].join(" ").toLowerCase().includes(keyword))
    .sort(sorts[sort][1]);

  return (
    <>
      <div role="search" className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr]">
        <label className="col-span-2 text-sm font-medium text-ink lg:col-span-1">Search<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, role or skill" className="field mt-1.5" /></label>
        <label className="text-sm font-medium text-ink">Skill<select value={skill} onChange={(event) => setSkill(event.target.value)} className="field mt-1.5"><option value="">Any skill</option>{skills.map((name) => <option key={name}>{name}</option>)}</select></label>
        <label className="text-sm font-medium text-ink">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)} className="field mt-1.5">{Object.entries(sorts).map(([value, [label]]) => <option key={value} value={value}>{label}</option>)}</select></label>
      </div>
      <p role="status" className="mb-4 mt-6 text-sm text-muted-ink">{visible.length === 1 ? "1 freelancer" : `${visible.length} freelancers`}</p>
      {visible.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visible.map((freelancer) => <FreelancerCard key={freelancer._id} freelancer={freelancer} />)}</div> : (
        <div className="panel py-14 text-center">
          <h2 className="text-xl font-bold text-ink">Nobody matches that yet</h2>
          <p className="mt-2 text-muted-ink">Try another skill, or post a task and let freelancers come to you.</p>
          <button type="button" onClick={() => { setSearch(""); setSkill(""); }} className="btn btn-outline mt-5">Clear filters</button>
        </div>
      )}
    </>
  );
}
