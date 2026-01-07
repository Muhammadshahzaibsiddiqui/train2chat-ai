'use client'

import Image from 'next/image';

import LogoDark from '/public/images/logo-dark.png';
import LogoWhite from '/public/images/logo-white.png';

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

const Logo = () => {
  // Hooks
  const { settings } = useSettings()

  const mode = settings.mode

  return (
    <div className='flex items-center min-bs-[24px]'>
      <Image src={mode === 'dark' ? LogoWhite : LogoDark} alt='logo' width={200} />
    </div>
  )
}

export default Logo
