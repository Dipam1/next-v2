'use client'

import { ArrowDown } from "lucide-react"
import Image from "next/image"

const ExploreBtn = ({ name }: { name: string }) => {
    return (
        <button type="button" id="explore-btn" className="mx-auto mt-7">
            <a href="#events">
                {name}
                <ArrowDown />
            </a>
        </button>
    )
}

export default ExploreBtn