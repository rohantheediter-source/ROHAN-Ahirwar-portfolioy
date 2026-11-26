import { useState } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {
  CertificateModal,
  type PreviewDocument,
} from './components/CertificateModal';
import type { CertificationItem } from './types/portfolio';

export function App() {
  const [previewDoc, setPreviewDoc] = useState<PreviewDocument | null>(null);

  const handlePreviewCert = (cert: CertificationItem) => {
    setPreviewDoc({
      title: cert.name,
      subtitle: cert.issuer,
      issueDate: cert.issueDate,
      credentialId: cert.credentialId,
      fileUrl: cert.fileUrl,
      fileType: cert.fileType,
      fileName: cert.fileName,
      verifyUrl: cert.verifyUrl,
    });
  };

  return (
    <div className="min-h-screen relative bg-[#020305] text-[#F8FAFC] carbon-grid-bg overflow-x-clip">
      <CyberBackground />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications onPreviewCertificate={handlePreviewCert} />
        <Achievements onPreviewDocument={setPreviewDoc} />
        <Contact />
      </main>

      <Footer />

      <CertificateModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}

export default App;
