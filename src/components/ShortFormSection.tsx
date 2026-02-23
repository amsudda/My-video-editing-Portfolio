import Autoplay from 'embla-carousel-autoplay';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AspectRatio } from './ui/aspect-ratio';
import ClientDetailModal from './ClientDetailModal';
import { fetchProjects } from '@/lib/api';
import { getVideoPreviewSource, parseVideoLinks } from '@/lib/videoLinks';

const ShortFormSection = () => {
  const { data: shortFormProjects = [] } = useQuery({
    queryKey: ['projects', 'SHORT_FORM'],
    queryFn: () => fetchProjects('SHORT_FORM'),
  });

  const apiClients = useMemo(
    () =>
      shortFormProjects.map((project) => {
        const parsedLinks = parseVideoLinks(project.videoUrl, project.videoUrls);
        const safeLinks = parsedLinks.length > 0 ? parsedLinks : [''];
        return {
          clientName: project.clientName,
          clientLogo: `https://ui-avatars.com/api/?name=${encodeURIComponent(project.clientName)}&background=111827&color=ffffff`,
          videos: safeLinks.map((url, index) => ({
            thumbnail:
              project.thumbnailUrl ??
              'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=355&fit=crop',
            title: index === 0 ? project.title : `${project.title} ${index + 1}`,
            url: url || undefined,
          })),
          description: project.description,
          editingStyle: project.editingStyle ?? 'Custom edits tailored to platform trends',
          goals: project.goals ?? 'Grow engagement and audience retention',
          outcome: project.outcome ?? 'Improved content performance and viewer reach',
        };
      }),
    [shortFormProjects],
  );

  const displayClients = apiClients;

  const [selectedClient, setSelectedClient] = useState<(typeof apiClients)[number] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();

  const handleMoreDetails = (client: typeof shortFormClients[0]) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };
  
  const applyEffects = useCallback((emblaApi: CarouselApi) => {
    const scrollProgress = emblaApi.scrollProgress();
    const slides = emblaApi.slideNodes();

    slides.forEach((slide, index) => {
      // The 'See All' card is the last slide, we don't want to apply effects to it.
      if (index === slides.length - 1) {
        // Reset styles for the last card in case of looping or other edge cases
        slide.style.opacity = '1';
        slide.style.filter = 'blur(0px)';
        return;
      }

      const diffToTarget = emblaApi.scrollSnapList()[index] - scrollProgress;
      const opacity = 1 - Math.abs(diffToTarget) * 0.5;
      const blur = Math.abs(diffToTarget) * 6;

      slide.style.opacity = `${opacity}`;
      slide.style.filter = `blur(${blur}px)`;
    });
  }, []);

  useEffect(() => {
    if (!api) return;

    applyEffects(api);
    api.on('scroll', applyEffects);
    api.on('reInit', applyEffects);

    return () => {
      api.off('scroll', applyEffects);
      api.off('reInit', applyEffects);
    };
  }, [api, applyEffects]);

  return (
    <section id="short-form" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Short-Form Video Editing
          </h2>
          <p className="text-lg text-muted-foreground">
            Reels • TikToks • Shorts
          </p>
        </motion.div>

        {/* Client Cards Carousel */}
        <div className="carousel-container">
          <Carousel
            setApi={setApi}
            opts={{
              align: 'center',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <div className="relative mb-4">
              <div className="flex justify-center">
                <div className="flex items-center gap-2">
                  <CarouselPrevious className="relative top-auto left-auto right-auto bottom-auto transform-none" />
                  <CarouselNext className="relative top-auto left-auto right-auto bottom-auto transform-none" />
                </div>
              </div>
            </div>
            <CarouselContent className="gap-4">
              {displayClients.map((client, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1">
                    <Card className="flex flex-col h-full bg-secondary/50 border-border/60 shadow-sm group/card">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Avatar>
                          <AvatarImage src={client.clientLogo} alt={client.clientName} />
                          <AvatarFallback>{client.clientName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-grow">
                          <h3 className="font-semibold text-foreground">{client.clientName}</h3>
                          <p className="text-sm text-muted-foreground">{client.videos.length} videos</p>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <div className="grid grid-cols-3 gap-2">
                          {client.videos.slice(0, 3).map((video, videoIndex) => (
                            <div key={videoIndex} className="rounded-md overflow-hidden">
                              <AspectRatio ratio={9 / 16}>
                                {video.url ? (
                                  (() => {
                                    const preview = getVideoPreviewSource(video.url);
                                    if (preview.type === 'file') {
                                      return (
                                        <video
                                          src={preview.src}
                                          className="object-cover w-full h-full"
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
                                          className="w-full h-full"
                                          loading="lazy"
                                          allow="autoplay; encrypted-media; picture-in-picture"
                                          referrerPolicy="strict-origin-when-cross-origin"
                                        />
                                      );
                                    }
                                    return (
                                      <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="object-cover w-full h-full"
                                      />
                                    );
                                  })()
                                ) : (
                                  <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="object-cover w-full h-full"
                                  />
                                )}
                              </AspectRatio>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="pt-4">
                        <button
                          onClick={() => handleMoreDetails(client)}
                          className="group/button w-full flex justify-between items-center rounded-md px-4 py-2 transition-colors duration-300 hover:bg-gradient-to-r hover:from-secondary hover:to-secondary/80"
                        >
                          <span className="text-sm text-muted-foreground">
                            More details
                          </span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/button:translate-x-1" />
                        </button>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="carousel-edge-overlay left" />
          <div className="carousel-edge-overlay right" />
        </div>
      </div>

      {/* Client Detail Modal */}
      <ClientDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        client={selectedClient}
      />
    </section>
  );
};

export default ShortFormSection;
