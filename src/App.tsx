import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GrihaCover } from './components/GrihaCover';
import { HouseWarmingMain } from './components/HouseWarmingMain';
import { bellEngine } from './utils/bellEngine';

export default function App() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    bellEngine.playTempleBell();
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence mode="wait">
      {!opened ? (
        <motion.div key="cover" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <GrihaCover onOpen={handleOpen} />
        </motion.div>
      ) : (
        <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <HouseWarmingMain onReplayCover={handleReplay} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
