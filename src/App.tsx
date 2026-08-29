import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { TrustLogos } from './components/common/TrustLogos';
import { PortfolioSection } from './components/portfolio/PortfolioSection';
import { ServicesSection } from './components/services/ServicesSection';
import { ProcessSection } from './components/process/ProcessSection';
import { Footer } from './components/common/Footer';
import { VideoModal } from './components/common/VideoModal';
import { ProjectWizardModal } from './components/wizard/ProjectWizardModal';
import { ProjectEstimatorModal } from './components/estimator/ProjectEstimatorModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Toast } from './components/common/Toast';

export function App() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [videoModal, setVideoModal] = useState<{
    isOpen: boolean;
    url: string;
    title: string;
  }>({
    isOpen: false,
    url: '',
    title: '',
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleOpenVideo = (url: string, title: string) => {
    setVideoModal({
      isOpen: true,
      url,
      title,
    });
  };

  const handleShowToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  return (
    <div style={{ background: '#09090b', minHeight: '100vh', color: '#fff' }}>
      {/* Navigation Bar */}
      <Navbar
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Hero Landing Banner */}
      <HeroSection
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenShowreel={() =>
          handleOpenVideo(
            'https://www.youtube.com/embed/dQw4w9WgXcQ',
            'WIZED Creative & Production House Showreel 2026'
          )
        }
      />

      {/* Client Brand Logos */}
      <TrustLogos />

      {/* Portfolio Selected Work (MongoDB API) */}
      <PortfolioSection onOpenVideo={handleOpenVideo} />

      {/* End-to-End Production Solutions */}
      <ServicesSection onOpenWizard={() => setIsWizardOpen(true)} />

      {/* Structured Production Process */}
      <ProcessSection />

      {/* Footer & CTA */}
      <Footer
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
      />

      {/* Video Modal Player */}
      <VideoModal
        isOpen={videoModal.isOpen}
        onClose={() => setVideoModal({ isOpen: false, url: '', title: '' })}
        videoUrl={videoModal.url}
        title={videoModal.title}
      />

      {/* 7-Step Interactive Project Brief Wizard */}
      <ProjectWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSuccess={(msg) => handleShowToast(msg, 'success')}
      />

      {/* Project Budget Estimator */}
      <ProjectEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onOpenWizard={() => setIsWizardOpen(true)}
      />

      {/* Database Admin Portal */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
