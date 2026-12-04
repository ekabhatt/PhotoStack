"use client";

import { useEffect, useState } from "react";
import PhotoList from "@/components/PhotoList";
import ProcessButton from "@/components/ProcessButton";

export default function Preview() {



    return (
        <div className="preview-page"> HI
            <PhotoList />
            <ProcessButton />
        </div>
    );

}