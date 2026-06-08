import { heroApi } from "../api/hero.api"
import type { SummaryInformation } from "../types/summary-information.response"

export const getSummary = async() => {
    const {data} = await heroApi.get<SummaryInformation>('/summary')
    return data
}