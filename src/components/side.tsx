import type { TitleSectionProps } from "../lib/types";

export default function DivSide( {titre, sousTitre, description}:TitleSectionProps){
    return(
        <>
        <div className="space-y-6 max-w-xl mx-auto">
      <h2 className="text-[#2F327D] text-xl font-bold md:text-3xl">
        {" "}
        {titre} <span className="text-amber-500">{sousTitre} </span>
      </h2>
      <p className="text-[#9CA3AF] text-xl md:text-xl">{description} </p>
    </div>
        </>
        
    )
}