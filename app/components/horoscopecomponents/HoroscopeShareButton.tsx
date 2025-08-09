'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CustomButton from '@/app/components/CustomButton';

type TimeframeType = 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'annual';

interface Props {
  sign: string;
  timeframe: TimeframeType;
  horoscopedate: string;
  generalContent: string;
  personalizedContent?: string | null;
  isMember: boolean;
}

const HoroscopeShareButton: React.FC<Props> = ({
  sign,
  timeframe,
  horoscopedate,
  generalContent,
  personalizedContent,
  isMember,
}) => {
  const [open, setOpen] = useState(false);
  const [includePersonalized, setIncludePersonalized] = useState(false);
  const [includeName, setIncludeName] = useState(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    if (open) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onCreateShare = async () => {
    setIsSubmitting(true);
    try {
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/share`;
      const contentType = includePersonalized && isMember && personalizedContent ? 'memberPreview' : 'general';
      const resp = await axios.post(url, {
        sign,
        timeframe,
        horoscopedate,
        contentType,
        isUserNameShown: includeName,
        content: contentType === 'general' ? generalContent : (personalizedContent ?? ''),
      });
      const payload = resp.data;
      const id = payload.sharedhoroscopekey || payload.id || '';
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const finalUrl = payload.shareUrl || (origin ? `${origin}/share/horoscope/${id}` : '');
      setShareUrl(finalUrl);
      if (navigator.share && finalUrl) {
        try {
          await navigator.share({ title: 'My Horoscope', url: finalUrl });
        } catch {
          // ignore
        }
      } else if (finalUrl) {
        await navigator.clipboard.writeText(finalUrl);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'inline-block' }}>
      <CustomButton type="primary" onClick={() => setOpen(true)}>Share</CustomButton>
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, background: '#0006', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'relative', background: 'white', padding: 16, maxWidth: 480, width: '90%', borderRadius: 8 }}
          >
            <button
              aria-label="Close"
              onClick={() => setOpen(false)}
              style={{ position: 'absolute', top: 8, right: 8, border: 'none', background: 'transparent', fontSize: 20, lineHeight: 1, cursor: 'pointer' }}
            >
              ×
            </button>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Share Horoscope</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={includePersonalized}
                  onChange={() => setIncludePersonalized(!includePersonalized)}
                  disabled={!isMember || !personalizedContent}
                />
                <span>Include personalized preview</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={includeName}
                  onChange={() => setIncludeName(!includeName)}
                />
                <span>Include my display name</span>
              </label>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <CustomButton type="primary" onClick={onCreateShare} disabled={isSubmitting}>
                  {isSubmitting ? 'Creating…' : 'Create link'}
                </CustomButton>
                <CustomButton type="close" onClick={() => setOpen(false)}>Close</CustomButton>
              </div>
              {shareUrl && (
                <div style={{ marginTop: 8, fontSize: 14 }}>
                  Link: <a href={shareUrl} target="_blank" rel="noreferrer">{shareUrl}</a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HoroscopeShareButton;

