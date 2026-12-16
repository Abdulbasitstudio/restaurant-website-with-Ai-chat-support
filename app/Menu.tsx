"use client";
import { Details } from "@/components/Sections";
import { useState } from "react";
import { dishes } from "@/lib/data";
import { Dish } from "@/components/Art";

export default function Menu() {
  const [avoid, setAvoid] = useState<string[]>([]);
  const all = [...new Set(dishes.flatMap(d => d.allergens))];
  const shown = dishes.filter(d => !d.allergens.some(a => avoid.includes(a)));
  return (
    <>
      <fieldset className="avoid"><legend>Hide dishes that list</legend>
        {all.map(a => <label key={a}><input type="checkbox" checked={avoid.includes(a)}
          onChange={() => setAvoid(avoid.includes(a) ? avoid.filter(x => x !== a) : [...avoid, a])} />{a}</label>)}
      </fieldset>
      <p className="note">One kitchen: traces are possible in every dish. Tell us about allergies before ordering.</p>
      <div className="menu">{[...new Set(shown.map(d => d.course))].map(course => (
        <section key={course}><h2>{course}</h2>
          {shown.filter(d => d.course === course).map(d => (
            <div className="dish" key={d.name}><Dish name={d.name} /><div><h3><span>{d.name}</span><span>{d.price.toFixed(2)} €</span></h3>
              <p>{d.text}{d.veg && " Vegetarian."}</p><Details name={d.name} /></div></div>
          ))}
        </section>
      ))}</div>
    </>
  );
}
