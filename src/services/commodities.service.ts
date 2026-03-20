import { ICommodity } from "@/@types/Commodity";
import api from "@/config/api";
import handleAxiosError from "@/helpers/handleAxiosError";

export default class CommoditiesService {
    static async get(commodity: string, interval: string, apiKey?: string): Promise<ICommodity> {
        try {
            const response = await api.get("", {
                params: {
                    function: commodity,
                    interval,
                    api_key: apiKey
                },
            });

            return response.data;
        } catch (error) {
            handleAxiosError(error);
        }
    }
}