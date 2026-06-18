import React, { useMemo, useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { 
  RefreshCw, Cloud, Wind, Droplets, Hash, 
  BookOpen, Globe, MapPin, ExternalLink, CalendarDays, Coins, 
  AlertCircle, ChevronRight, TrendingUp, Compass, Clock, Play,
  Banknote
} from 'lucide-react';
import {
  useGetWeather, getGetWeatherQueryKey,
  useGetCurrency, getGetCurrencyQueryKey,
  useGetTurkeyNews, getGetTurkeyNewsQueryKey,
  useGetWorldNews, getGetWorldNewsQueryKey,
  useGetTwitterTrends, getGetTwitterTrendsQueryKey,
  useGetEksiTrends, getGetEksiTrendsQueryKey,
  useGetYouTubeTrends, getGetYouTubeTrendsQueryKey,
  useGetHistoryToday, getGetHistoryTodayQueryKey
} from '@workspace/api-client-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

// Helper component for loading states
const CardSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-10 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-4/5" />
  </div>
);

// Helper component for error states
const CardError = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center py-6 text-muted-foreground text-center space-y-2">
    <AlertCircle className="w-8 h-8 text-destructive/60" />
    <p className="text-sm font-medium">{message}</p>
  </div>
);

export default function Dashboard() {
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    queryClient.invalidateQueries();
  };

  const currentDate = useMemo(() => {
    return new Date().toLocaleDateString('tr-TR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, []);

  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const salaryDaysLeft = useMemo(() => {
    const now = new Date();
    const today = now.getDate();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    if (today < 10) {
      return 10 - today;
    } else if (today > 10) {
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
      return daysInMonth - today + 10;
    }
    return 0;
  }, []);

  // Fetch all data
  const weather = useGetWeather({ query: { queryKey: getGetWeatherQueryKey() } });
  const currency = useGetCurrency({ query: { queryKey: getGetCurrencyQueryKey() } });
  const turkeyNews = useGetTurkeyNews({ query: { queryKey: getGetTurkeyNewsQueryKey() } });
  const worldNews = useGetWorldNews({ query: { queryKey: getGetWorldNewsQueryKey() } });
  const twitterTrends = useGetTwitterTrends({ query: { queryKey: getGetTwitterTrendsQueryKey() } });
  const eksiTrends = useGetEksiTrends({ query: { queryKey: getGetEksiTrendsQueryKey() } });
  const youtubeTrends = useGetYouTubeTrends({ query: { queryKey: getGetYouTubeTrendsQueryKey() } });
  const historyToday = useGetHistoryToday({ query: { queryKey: getGetHistoryTodayQueryKey() } });

  const isRefreshing = 
    weather.isFetching || 
    currency.isFetching || 
    turkeyNews.isFetching || 
    worldNews.isFetching || 
    twitterTrends.isFetching || 
    eksiTrends.isFetching || 
    youtubeTrends.isFetching ||
    historyToday.isFetching;

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header Section */}
      <header className="bg-card border-b border-border/50 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-sm">
              <Compass className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-foreground leading-tight tracking-tight">Gündem Paneli</h1>
              <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                <CalendarDays className="w-3.5 h-3.5" />
                {currentDate}
                <span className="text-xs bg-muted px-1.5 py-0.5 rounded">{currentTime}</span>
              </p>
            </div>
          </div>
          
          <Button 
            onClick={handleRefresh} 
            disabled={isRefreshing}
            variant="outline"
            className="gap-2 bg-card hover:bg-muted font-medium border-border/60 shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Yenile</span>
          </Button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Hava Durumu */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Cloud className="w-5 h-5 text-primary" />
                Hava Durumu
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {weather.isLoading ? <CardSkeleton /> : weather.isError ? <CardError message="Hava durumu yüklenemedi." /> : (
                <div className="flex flex-col items-center">
                  <div className="text-5xl font-light font-serif tracking-tighter text-foreground mb-1">
                    {weather.data?.temperature}°C
                  </div>
                  <div className="text-lg font-medium text-muted-foreground capitalize mb-6 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" /> Antalya, {weather.data?.description}
                  </div>
                  
                  <div className="w-full grid grid-cols-2 gap-4 border-t border-border/50 pt-4">
                    <div className="flex flex-col items-center p-3 bg-muted/30 rounded-lg">
                      <Droplets className="w-5 h-5 text-primary/70 mb-1" />
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Nem</span>
                      <span className="text-sm font-semibold">{weather.data?.humidity}%</span>
                    </div>
                    <div className="flex flex-col items-center p-3 bg-muted/30 rounded-lg">
                      <Wind className="w-5 h-5 text-primary/70 mb-1" />
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Rüzgar</span>
                      <span className="text-sm font-semibold">{weather.data?.wind_speed} km/s</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Döviz & Altın */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Coins className="w-5 h-5 text-primary" />
                Piyasalar
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {currency.isLoading ? <CardSkeleton /> : currency.isError ? <CardError message="Piyasa verileri yüklenemedi." /> : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-700 dark:text-green-400 font-bold text-sm">
                        $
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Dolar</div>
                        <div className="text-xs text-muted-foreground">USD/TRY</div>
                      </div>
                    </div>
                    <div className="text-lg font-serif font-semibold">{currency.data?.usd_try.toFixed(2)}</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-400 font-bold text-sm">
                        €
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Euro</div>
                        <div className="text-xs text-muted-foreground">EUR/TRY</div>
                      </div>
                    </div>
                    <div className="text-lg font-serif font-semibold">{currency.data?.eur_try.toFixed(2)}</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-700 dark:text-yellow-500 font-bold text-sm">
                        G
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Gram Altın</div>
                        <div className="text-xs text-muted-foreground">TRY/Gr</div>
                      </div>
                    </div>
                    <div className="text-lg font-serif font-semibold">{currency.data?.gold_gram_try.toFixed(2)}</div>
                  </div>
                  
                  <div className="text-xs text-right text-muted-foreground flex items-center justify-end gap-1 mt-2">
                    <Clock className="w-3 h-3" /> Son güncelleme: {new Date(currency.data?.updated_at || "").toLocaleTimeString('tr-TR', {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Twitter Gündemi */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Hash className="w-5 h-5 text-primary" />
                X (Twitter) Gündemi
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              {twitterTrends.isLoading ? <div className="p-6"><CardSkeleton /></div> : twitterTrends.isError ? <CardError message="Trendler yüklenemedi." /> : (
                <div className="divide-y divide-border/40">
                  {twitterTrends.data?.slice(0, 5).map((trend, i) => (
                    <a 
                      key={i} 
                      href={trend.url || `https://twitter.com/search?q=${encodeURIComponent(trend.topic)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="text-lg font-serif font-bold text-muted-foreground/60 w-5 text-center group-hover:text-primary transition-colors">
                        {trend.rank}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">{trend.topic}</div>
                        {trend.tweet_count && (
                          <div className="text-xs text-muted-foreground mt-0.5">{trend.tweet_count} Tweet</div>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Ekşi Sözlük Gündemi */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <TrendingUp className="w-5 h-5 text-primary" />
                Ekşi Sözlük Gündemi
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              {eksiTrends.isLoading ? <div className="p-6"><CardSkeleton /></div> : eksiTrends.isError ? <CardError message="Gündem yüklenemedi." /> : (
                <div className="divide-y divide-border/40">
                  {eksiTrends.data?.slice(0, 5).map((trend, i) => (
                    <a 
                      key={i} 
                      href={trend.url || `https://eksisozluk.com/basliklar/gundem?q=${encodeURIComponent(trend.topic)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="text-lg font-serif font-bold text-muted-foreground/60 w-5 text-center group-hover:text-primary transition-colors">
                        {trend.rank}
                      </div>
                      <div className="flex-1 font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {trend.topic}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* YouTube Gündemi */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Play className="w-5 h-5 text-primary fill-primary" />
                YouTube Gündemi
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              {youtubeTrends.isLoading ? <div className="p-6"><CardSkeleton /></div> : youtubeTrends.isError ? <CardError message="YouTube gündemi yüklenemedi." /> : (
                <div className="divide-y divide-border/40">
                  {youtubeTrends.data?.slice(0, 5).map((video, i) => (
                    <a 
                      key={i} 
                      href={video.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="text-sm font-serif font-bold text-muted-foreground/60 w-4 text-center group-hover:text-primary transition-colors">
                        {video.rank}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {video.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                          <span>{video.channel}</span>
                          {video.views && <span>{video.views}</span>}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Maaş Günü Bilgisi */}
          <Card className="col-span-1 shadow-sm border-border/50 bg-card border-l-4 border-l-primary">
            <CardHeader className="bg-muted/30 pb-3 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Banknote className="w-5 h-5 text-primary" />
                Maaş Günü
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
              <div className="flex flex-col items-center text-center">
                <div className="text-4xl font-serif font-bold text-primary mb-1">
                  {salaryDaysLeft}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  Ayın 10’una kalan gün
                </div>
                <div className="text-xs text-muted-foreground/70 mt-1">
                  {salaryDaysLeft === 1 ? "gün kaldı" : salaryDaysLeft === 0 ? "Bugün maaş günü!" : "gün kaldı"}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Türkiye Haberleri */}
          <Card className="col-span-1 md:col-span-2 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <BookOpen className="w-5 h-5 text-primary" />
                Türkiye Haberleri
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              {turkeyNews.isLoading ? <div className="p-6"><CardSkeleton /></div> : turkeyNews.isError ? <CardError message="Haberler yüklenemedi." /> : (
                <div className="divide-y divide-border/40">
                  {turkeyNews.data?.slice(0, 5).map((news, i) => (
                    <a 
                      key={i} 
                      href={news.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-5 hover:bg-muted/30 transition-colors group"
                    >
                      <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {news.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="uppercase tracking-wider font-semibold bg-muted px-2 py-0.5 rounded-sm text-foreground/70">{news.source}</span>
                        <div className="flex items-center gap-1">
                          Okumaya devam et <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Dünya Haberleri */}
          <Card className="col-span-1 md:col-span-2 shadow-sm border-border/50 bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <Globe className="w-5 h-5 text-primary" />
                Dünya Haberleri
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              {worldNews.isLoading ? <div className="p-6"><CardSkeleton /></div> : worldNews.isError ? <CardError message="Haberler yüklenemedi." /> : (
                <div className="divide-y divide-border/40">
                  {worldNews.data?.slice(0, 5).map((news, i) => (
                    <a 
                      key={i} 
                      href={news.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-5 hover:bg-muted/30 transition-colors group"
                    >
                      <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {news.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="uppercase tracking-wider font-semibold bg-muted px-2 py-0.5 rounded-sm text-foreground/70">{news.source}</span>
                        <div className="flex items-center gap-1">
                          Okumaya devam et <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tarihte Bugün */}
          <Card className="col-span-1 md:col-span-2 xl:col-span-4 shadow-sm border-border/50 bg-card mb-8">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg font-serif">
                <CalendarDays className="w-5 h-5 text-primary" />
                Tarihte Bugün
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {historyToday.isLoading ? <CardSkeleton /> : historyToday.isError ? <CardError message="Tarihi veriler yüklenemedi." /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {historyToday.data?.slice(0, 6).map((event, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-lg bg-muted/20 border border-border/30 hover:border-primary/30 transition-colors">
                      <div className="font-serif text-xl font-bold text-primary shrink-0">
                        {event.year}
                      </div>
                      <div className="text-sm text-foreground leading-relaxed">
                        {event.description}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
