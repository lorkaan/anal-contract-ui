import type { ProcessResponse } from "../types/sentence"

export async function processFile(file: File): Promise<ProcessResponse> {

    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch("http://localhost:8000/api/process/", {
        method: "POST",
        body: formData
    })

    if (!response.ok) {
        throw new Error("Unable to process file")
    }

    return response.json()
}