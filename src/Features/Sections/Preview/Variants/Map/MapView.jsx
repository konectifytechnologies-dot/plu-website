import { useEffect, useRef } from 'react';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useSnapshot } from 'valtio';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { IconFolderCode } from "@tabler/icons-react"
import { Skeleton } from '@/components/ui/skeleton';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import GoogleMapEmbedDialog from './GoogleEmbedDialog';


export default function MapView({section}){
  const params = useSnapshot(queryParamsStore)
  const {mediaquery, siteid} = params?.state
  const isMobile = mediaquery === 'mobile';
  const height = isMobile ? (section.mobileStyles.height ?? '400') : (section.styles.height ?? '400') 

  const { data:website, isPending, isLoading, isError, error } = useQuery({
      queryKey: ['GOOGLE_MAPS', { id: siteid }],
      queryFn: async () => {
        const { data } = await axios.get(`/api/v2/google/map/${siteid}`)
        return data;
      },
  });
  console.log(website);
  
    return(
        <>
          {isLoading && (
            <div className='w-full'>
              <Skeleton className="aspect-video w-full" />
            </div>
          )}
          {website && (
            <>
              {!website.google_maps_url ? 
                <div>
                  <Empty>
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <IconFolderCode />
                        </EmptyMedia>
                        <EmptyTitle className="font-figtree text-base font-medium text-primary">Google Map Not Connected</EmptyTitle>
                        <EmptyDescription className="font-figtree text-sm font-medium text-primary">You haven&apos;t connected Google Map, connect Google map below</EmptyDescription>
                      </EmptyHeader>
                      <EmptyContent className="flex-row justify-center gap-2">
                          <GoogleMapEmbedDialog />
                      </EmptyContent>
                  </Empty>
                </div>
                :
                <div>
                  <div className='flex items-center justify-center py-4'>
                    <GoogleMapEmbedDialog existingEmbedCode={website.google_maps_url} />
                  </div>
                    <iframe 
                    src={`${website.google_maps_url}`}
                    width="100%" 
                    height={height}  
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="strict-origin-when-cross-origin"
                    ></iframe>
                </div>
                
              }
            </>
          )}
        </>
    )
}
