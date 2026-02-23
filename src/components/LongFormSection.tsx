import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import ClientDetailModal from './ClientDetailModal';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { fetchProjects } from '@/lib/api';
import { getVideoPreviewSource, parseVideoLinks } from '@/lib/videoLinks';

type LongFormClient = {
  clientName: string;
  clientLogo: string;
  videos: { thumbnail: string; title: string; url?: string }[];
  projectLabel: string;
  quality: string;
  description: string;
  editingStyle: string;
  goals: string;
  outcome: string;
  isWideFormat?: boolean;
};

const LongFormSection = () => {
  const { data: longFormProjects = [] } = useQuery({
    queryKey: ['projects', 'LONG_FORM'],
    queryFn: () => fetchProjects('LONG_FORM'),
  });

  const apiClients = useMemo(
    () =>
      longFormProjects.map((project) => {
        const parsedLinks = parseVideoLinks(project.videoUrl, project.videoUrls);
        const safeLinks = parsedLinks.length > 0 ? parsedLinks : [''];
        return {
          clientName: project.clientName,
          clientLogo: `https://ui-avatars.com/api/?name=${encodeURIComponent(project.clientName)}&background=111827&color=ffffff`,
          videos: safeLinks.map((url, index) => ({
            thumbnail:
              project.thumbnailUrl ??
              'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=450&fit=crop',
            title: index === 0 ? project.title : `${project.title} ${index + 1}`,
            url: url || undefined,
          })),
          projectLabel: project.projectLabel ?? project.title,
          quality: project.quality ?? 'HD',
          description: project.description,
          editingStyle: project.editingStyle ?? 'Narrative-driven post production',
          goals: project.goals ?? 'Deliver compelling long-form storytelling',
          outcome: project.outcome ?? 'Improved watch time and audience growth',
          isWideFormat: true,
        };
      }),
    [longFormProjects],
  );

  const displayClients = apiClients;

  const [selectedClient, setSelectedClient] = useState<LongFormClient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMoreDetails = (client: LongFormClient) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  return (
    <section id="long-form" className="bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1560px] px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-[1480px]"
        >
          <h2 className="mb-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-[52px]">
            Long-Form Video Editing
          </h2>
          <p className="text-base text-muted-foreground/85 md:text-lg">
            Documentaries | Brand Stories | Music Videos | Educational Content
          </p>
        </motion.div>

        <Carousel
          opts={{
            align: 'start',
            loop: false,
          }}
          className="mx-auto w-full max-w-[1480px]"
        >
          <div className="mb-7 flex items-center gap-3">
            <CarouselPrevious className="relative bottom-auto left-auto right-auto top-auto h-10 w-10 transform-none border-border/40 bg-background/70 text-muted-foreground hover:bg-secondary/40 hover:text-foreground" />
            <CarouselNext className="relative bottom-auto left-auto right-auto top-auto h-10 w-10 transform-none border-border/40 bg-background/70 text-muted-foreground hover:bg-secondary/40 hover:text-foreground" />
          </div>

          <CarouselContent className="-ml-4">
            {displayClients.map((client, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-[90%] lg:basis-1/2 xl:basis-1/2">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="h-full overflow-hidden rounded-2xl border border-border/20 bg-gradient-to-b from-card/80 via-card/70 to-card/60 shadow-[0_10px_30px_hsl(220_55%_2%_/_0.55)] backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 p-6 pb-4">
                    <Avatar className="h-12 w-12 border border-border/40">
                      <AvatarImage src={client.clientLogo} alt={client.clientName} />
                      <AvatarFallback>{client.clientName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-[28px] font-semibold leading-tight text-foreground">{client.clientName}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{client.videos.length} video</p>
                    </div>
                  </div>

                  <div className="px-6">
                    <div className="relative overflow-hidden rounded-[14px] border border-border/15 shadow-[inset_0_0_0_1px_hsl(0_0%_100%_/_0.02)]">
                      <AspectRatio ratio={16 / 9}>
                        {(() => {
                          const video = client.videos[0];
                          if (video?.url) {
                            const preview = getVideoPreviewSource(video.url);
                            if (preview.type === 'file') {
                              return (
                                <video
                                  src={preview.src}
                                  className="h-full w-full object-cover"
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                />
                              );
                            }
                            if (preview.type === 'embed') {
                              return (
                                <iframe
                                  src={preview.src}
                                  title={`${video.title} preview`}
                                  className="h-full w-full"
                                  loading="lazy"
                                  allow="autoplay; encrypted-media; picture-in-picture"
                                  referrerPolicy="strict-origin-when-cross-origin"
                                />
                              );
                            }
                          }
                          return (
                            <img
                              src={video?.thumbnail}
                              alt={video?.title ?? 'Project preview'}
                              className="h-full w-full object-cover"
                            />
                          );
                        })()}
                      </AspectRatio>
                      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                      <div className="absolute bottom-3 left-4">
                        <p className="text-5xl font-semibold tracking-tight text-white/95">{client.quality}</p>
                        <p className="text-[17px] text-white/85">{client.projectLabel}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 px-6 pb-4 pt-2">
                    <button
                      onClick={() => handleMoreDetails(client)}
                      className="group/button w-full flex justify-between items-center rounded-md px-4 py-2 transition-colors duration-300 hover:bg-gradient-to-r hover:from-secondary hover:to-secondary/80"
                    >
                      <span className="text-sm text-muted-foreground">More details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/button:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <ClientDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        client={selectedClient}
      />
    </section>
  );
};

export default LongFormSection;
