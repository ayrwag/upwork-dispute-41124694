// app/help/[id]/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import { useUserStore } from '../../store/userStore';
import TopStatusBar from '../../components/TopStatusBar';
import PubLayout from '../../components/PubLayout';
import LogoComponent from '../../components/statusbar/LogoComponent';
import LoginOrSignup from '../../components/LoginOrSignup';
import { ValidateCtaToast } from '../../components/ValidateCtaToast';
import CustomButton from '../../components/CustomButton';
import styles from '../../components/AALayout.module.css';
import helpstyles from './page.module.css';
import { Article } from '../../types/article';
import Image from 'next/image';
import FavoriteComponent from '@/app/components/FavoriteComponent';

const ArticlePage: React.FC = () => {
  const router = useRouter();
  const { id } = useParams();
  const user = useUserStore((state) => state.user);
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/articles/${id}`);
        setArticle(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching article:", error);
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id, router]);

  return (
    <PubLayout>
      <BreadcrumbComponent location={'Help & Support'} />
      {user ? (
        <TopStatusBar />
      ) : (
        <>
          <div className={styles.statusbar}>
            <LogoComponent />
          </div>
          <div className={styles.loginSignup}>
            <LoginOrSignup />
          </div>
        </>
      )}
      {loading? (
        <p>Loading...</p>
      ) : (
        <div className={helpstyles.contentContainer}>
          <div className={helpstyles.content}>
            <div className={helpstyles.infoBox}>
              {article? (
                <>
                  <h1 className={helpstyles.articleTitle}>{article.title}</h1>
                  <h2 className={helpstyles.articleSubtitle}>{article.subtitle}</h2>
                  <div className={helpstyles.inlineContainer}>
                    <FavoriteComponent entityType="article" entityId={article.articleid} />
                    <p className={helpstyles.articleAuthor}>By {article.author}</p>
                  </div>
                  <div className={helpstyles.articleBody} dangerouslySetInnerHTML={{ __html: article.body }} />
                </>
            ) : (
              <>
                <h1>Article Not Found</h1>
                <div className={`${helpstyles.lostimage} ${styles.marquee}`}>
                  <Image alt='' src='/helpmissing.png' width={9999} height={3333} />
                </div>
                <div className={styles.centerMe}>
                  <p>That help article was not found. Please try again.</p>
                </div>
                <div className={styles.centerMe}>
                  <CustomButton type='action' onClick={() => router.push('/help')}>Back to Help</CustomButton>
                </div>
              </>
            )}
              <p>&nbsp;</p>
            </div>
          </div>
        </div>
      )}
      <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
      <CustomButton type='close' onClick={() => router.push('/help')}>Close</CustomButton>
    </PubLayout>
  );
};

export default ArticlePage;
