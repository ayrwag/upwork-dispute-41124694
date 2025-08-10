'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Head from 'next/head';
import axios from 'axios';
import AALayoutNew from '@/app/components/AALayoutNew';
import { BreadcrumbComponent } from '@/app/components/BreadcrumbComponent';
import TopStatusBarNew from '@/app/components/TopStatusBarNew';
import LogoComponent from '@/app/components/statusbar/LogoComponent';
import LoginOrSignup from '@/app/components/LoginOrSignup';
import CustomButton from '@/app/components/CustomButton';
import { useUserStore } from '@/app/store/userStore';

interface SharedHoroscope {
  sharedhoroscopekey: string;
  sign: string;
  timeframe: 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'annual';
  horoscopedate: string;
  content: string;
  summary?: string;
  isPersonalizedShared: boolean;
  isUserNameShown: boolean;
  userDisplayName?: string;
  imageurl?: string;
  referralcode?: string;
  createdat: string;
}

const SharedHoroscopePage: React.FC = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const user = useUserStore((s) => s.user);

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<SharedHoroscope | null>(null);

  useEffect(() => {
    const fetchShared = async () => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/shared/${id}`;
        const resp = await axios.get(url);
        const payload = Array.isArray(resp.data) ? resp.data[0] : resp.data;
        setData(payload || null);
      } catch (e) {
        // No-op: leave data null; page will render a minimal fallback
      } finally {
        setIsLoading(false);
      }
    };
    fetchShared();
  }, [id]);

  const title = data
    ? `${data.sign} ${data.timeframe} horoscope`
    : 'Shared Horoscope';
  const description = data?.summary || 'View this shared horoscope on Atmospheric Arcana';
  const ogImage = data?.imageurl || '';
  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/share/horoscope/${id}` : '';

  return (
    <AALayoutNew>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {ogImage && <meta property="og:image" content={ogImage} />}
        {shareUrl && <meta property="og:url" content={shareUrl} />}
      </Head>

      <BreadcrumbComponent location="Shared Horoscope" />
      {user ? (
        <TopStatusBarNew />
      ) : (
        <>
          <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm">
            <LogoComponent />
            <LoginOrSignup />
          </div>
        </>
      )}

      <div className="w-full">
        <div className="text-center">
          {isLoading && <div className="text-lg">Loading...</div>}
          {!isLoading && !data && (
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Shared Horoscope</h1>
              <p className="text-lg text-gray-600">Unable to load this shared horoscope.</p>
            </div>
          )}
          {!isLoading && data && (
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                {data.sign} • {data.timeframe.charAt(0).toUpperCase() + data.timeframe.slice(1)}
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Horoscope for{' '}
                {new Date(data.horoscopedate + 'T12:00:00').toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
              <article 
                className="prose prose-lg max-w-none bg-white/20 backdrop-blur-sm rounded-lg p-8 mb-8"
                dangerouslySetInnerHTML={{ __html: data.content }} 
              />
              <div className="text-center">
                <CustomButton type="action" onClick={() => router.push('/signup')}>
                  Get your personalized horoscope
                </CustomButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </AALayoutNew>
  );
};

export default SharedHoroscopePage;

