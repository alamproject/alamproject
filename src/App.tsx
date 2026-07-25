import { useState, useEffect } from 'react';
import { Address } from './types';
import AndroidFrame from './components/AndroidFrame';
import HeaderBar from './components/HeaderBar';
import BottomNav, { TabType } from './components/BottomNav';
import SingleAddressView from './components/SingleAddressView';
import BatchGeneratorView from './components/BatchGeneratorView';
import ShippingLabelView from './components/ShippingLabelView';
import AIAssistantView from './components/AIAssistantView';
import SavedAddressesView from './components/SavedAddressesView';
import FloatingOverlayWidget from './components/FloatingOverlayWidget';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('single');
  const [overlayOpen, setOverlayOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>(() => {
    try {
      const stored = localStorage.getItem('alamatku_saved');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [shippingLabelRecipient, setShippingLabelRecipient] = useState<Address | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Persist saved addresses
  useEffect(() => {
    try {
      localStorage.setItem('alamatku_saved', JSON.stringify(savedAddresses));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [savedAddresses]);

  const handleSaveAddress = (address: Address) => {
    if (savedAddresses.some((a) => a.id === address.id)) return;
    setSavedAddresses([address, ...savedAddresses]);
  };

  const handleRemoveAddress = (id: string) => {
    setSavedAddresses(savedAddresses.filter((a) => a.id !== id));
  };

  const isSaved = (id: string) => {
    return savedAddresses.some((a) => a.id === id);
  };

  const handleOpenShippingLabel = (address: Address) => {
    setShippingLabelRecipient(address);
    setActiveTab('shipping');
  };

  return (
    <AndroidFrame isMobileFrame={isMobileFrame} setIsMobileFrame={setIsMobileFrame}>
      <div className="flex-1 flex flex-col min-h-full relative">
        {/* Header */}
        <HeaderBar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isMobileFrame={isMobileFrame}
          setIsMobileFrame={setIsMobileFrame}
          overlayOpen={overlayOpen}
          setOverlayOpen={setOverlayOpen}
        />

        {/* Floating Overlay Window */}
        <FloatingOverlayWidget
          isOpen={overlayOpen}
          onClose={() => setOverlayOpen(false)}
          savedAddresses={savedAddresses}
          onSaveAddress={handleSaveAddress}
          onSelectAddressForLabel={handleOpenShippingLabel}
        />

        {/* Main Scrollable View */}
        <main className="flex-1 p-3 sm:p-4 max-w-2xl mx-auto w-full">
          {activeTab === 'single' && (
            <SingleAddressView
              onSaveAddress={handleSaveAddress}
              isSaved={isSaved}
              onOpenShippingLabel={handleOpenShippingLabel}
            />
          )}

          {activeTab === 'batch' && (
            <BatchGeneratorView
              onSaveAddress={handleSaveAddress}
            />
          )}

          {activeTab === 'shipping' && (
            <ShippingLabelView initialRecipient={shippingLabelRecipient} />
          )}

          {activeTab === 'ai' && (
            <AIAssistantView
              onSaveAddress={handleSaveAddress}
              isSaved={isSaved}
            />
          )}

          {activeTab === 'saved' && (
            <SavedAddressesView
              savedAddresses={savedAddresses}
              onRemoveAddress={handleRemoveAddress}
              onClearAll={() => setSavedAddresses([])}
              onGoToGenerator={() => setActiveTab('single')}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          savedCount={savedAddresses.length}
        />
      </div>
    </AndroidFrame>
  );
}
