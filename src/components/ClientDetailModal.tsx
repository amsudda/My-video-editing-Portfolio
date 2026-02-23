import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Target, TrendingUp } from 'lucide-react';
import { getVideoPreviewSource, normalizeEmbedUrl } from '@/lib/videoLinks';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

interface VideoPreview {
  thumbnail: string;
  title: string;
  url?: string;
}

interface ClientDetails {
  clientName: string;
  clientLogo: string;
  videos: VideoPreview[];
  description: string;
  editingStyle: string;
  goals: string;
  outcome: string;
  isWideFormat?: boolean;
}

interface ClientDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: ClientDetails | null;
}

const ClientDetailModal = ({ isOpen, onClose, client }: ClientDetailModalProps) => {
  if (!client) return null;

  const playableVideos = useMemo(() => client.videos.filter((video) => typeof video.url === 'string' && video.url.trim().length > 0), [client.videos]);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(playableVideos[0]?.url ?? null);

  useEffect(() => {
    setActiveVideoUrl(playableVideos[0]?.url ?? null);
  }, [client, playableVideos]);

  const activeVideo = activeVideoUrl ? normalizeEmbedUrl(activeVideoUrl) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-4 md:inset-10 lg:inset-20 z-50 overflow-hidden"
          >
            <div className="relative h-full bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary border border-border">
                    <img 
                      src={client.clientLogo} 
                      alt={client.clientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{client.clientName}</h2>
                    <p className="text-sm text-muted-foreground">
                      {client.isWideFormat ? 'Long-Form Content' : 'Short-Form Content'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-secondary transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-8">
                  {/* Video Previews */}
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                      Project Videos
                    </h3>
                    {activeVideo ? (
                      <div className="mb-4 rounded-xl overflow-hidden border border-border bg-black">
                        <div className={client.isWideFormat ? 'mx-auto max-w-[520px]' : 'mx-auto max-w-[320px]'}>
                          <div className={client.isWideFormat ? 'video-preview-wide' : 'video-preview'}>
                          {activeVideo.type === 'embed' ? (
                            <iframe
                              src={activeVideo.src}
                              title="Project video player"
                              className="w-full h-full"
                              allow="autoplay; encrypted-media; picture-in-picture"
                              allowFullScreen
                            />
                          ) : (
                            <video src={activeVideo.src} controls className="w-full h-full object-cover" />
                          )}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Project Details */}
                  <div className="space-y-6">
                    {playableVideos.length > 1 ? (
                      <div className="rounded-2xl border border-border/60 bg-secondary/30 p-4">
                        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                          Other Videos
                        </h3>
                        <Carousel
                          opts={{ align: 'start', loop: false }}
                          className="w-full"
                        >
                          <div className="mb-3 flex items-center gap-2">
                            <CarouselPrevious className="relative bottom-auto left-auto right-auto top-auto h-8 w-8 transform-none border-border/40 bg-background/60 text-muted-foreground hover:bg-secondary/40 hover:text-foreground" />
                            <CarouselNext className="relative bottom-auto left-auto right-auto top-auto h-8 w-8 transform-none border-border/40 bg-background/60 text-muted-foreground hover:bg-secondary/40 hover:text-foreground" />
                          </div>
                          <CarouselContent className="-ml-2">
                            {playableVideos.map((video, index) => {
                              const isActive = video.url === activeVideoUrl;
                              const preview = video.url ? getVideoPreviewSource(video.url) : null;
                              return (
                                <CarouselItem key={`${video.title}-${index}`} className="pl-2 basis-auto">
                                  <button
                                    type="button"
                                    onClick={() => setActiveVideoUrl(video.url ?? null)}
                                    className={`h-28 w-28 rounded-lg border p-0.5 transition-colors ${
                                      isActive
                                        ? 'border-primary bg-primary/15 text-primary'
                                        : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
                                    }`}
                                  >
                                    <div className="h-full w-full overflow-hidden rounded-[8px] border border-border/60">
                                      {preview?.type === 'file' ? (
                                        <video
                                          src={preview.src}
                                          className="h-full w-full object-cover"
                                          autoPlay
                                          muted
                                          loop
                                          playsInline
                                          preload="metadata"
                                        />
                                      ) : preview?.type === 'embed' ? (
                                        <iframe
                                          src={preview.src}
                                          title={`${video.title} preview`}
                                          className="h-full w-full pointer-events-none"
                                          loading="lazy"
                                          allow="autoplay; encrypted-media; picture-in-picture"
                                          referrerPolicy="strict-origin-when-cross-origin"
                                        />
                                      ) : null}
                                    </div>
                                  </button>
                                </CarouselItem>
                              );
                            })}
                          </CarouselContent>
                        </Carousel>
                      </div>
                    ) : null}
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                        Project Description
                      </h3>
                      <p className="text-foreground leading-relaxed">{client.description}</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium text-muted-foreground">Editing Style</span>
                        </div>
                        <p className="text-foreground">{client.editingStyle}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium text-muted-foreground">Goals</span>
                        </div>
                        <p className="text-foreground">{client.goals}</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">Outcome</span>
                      </div>
                      <p className="text-foreground">{client.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ClientDetailModal;
