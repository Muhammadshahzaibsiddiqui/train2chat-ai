'use client'

import classnames from 'classnames'

import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

const FooterContent = () => {
  return (
    <div className={classnames(verticalLayoutClasses.footerContent, 'flex items-center justify-center')}>
      <p style={{ fontSize: '0.75rem', opacity: 0.4, margin: 0 }}>
        {`© ${new Date().getFullYear()} Train2Chat AI · Made by Muhammad Shahzaib Siddiqui`}
      </p>
    </div>
  )
}

export default FooterContent
