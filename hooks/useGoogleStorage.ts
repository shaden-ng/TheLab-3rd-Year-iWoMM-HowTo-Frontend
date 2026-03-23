import { useSuspenseQuery } from "@tanstack/react-query";
import {SignedUrlDto} from "../models/tutorial";
import {getSignedUrl} from "../services/googleStorageService";

export function useGetSignedUrl(filename: string) {
    const {data: signedUrl} = useSuspenseQuery<SignedUrlDto>({
        queryKey: ["signedUrl", filename],
        queryFn: () => getSignedUrl(filename)
    })

    return {
        signedUrl: signedUrl,
    };
}