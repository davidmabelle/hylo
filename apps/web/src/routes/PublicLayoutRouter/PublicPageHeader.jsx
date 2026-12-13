import React from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet'
import { useLocation } from 'react-router-dom'
import { authPathWithReturnTo } from 'util/returnToPath'

export default function PublicPageHeader () {
  const { t } = useTranslation()
  const location = useLocation()
  // Bring people back to this public page once they have signed in or signed up
  const returnToPath = location.pathname + location.search
  return (
    <div className='bg-white/10 shadow-md'>
      <Helmet>
        <title>{t('Public')} | Cocreators</title>
        <meta name='description' content='Cocreators: Public content' />
      </Helmet>
      <div className='w-full mx-auto px-4'>
        <div className='flex justify-between items-center h-16'>
          <a href='/'>
            <img className='h-8 w-auto my-0 dark:hidden' src='/hylo-logo-dark-horizontal.svg' alt={t('Cocreators logo')} />
            <img className='h-8 w-auto my-0 hidden dark:block' src='/hylo-logo-light-horizontal.svg' alt={t('Cocreators logo')} />
          </a>
          <div className='flex items-center gap-4'>
            <a href={authPathWithReturnTo('/login', returnToPath)} className='text-foreground hover:text-foreground/80 transition-colors'>{t('Sign in')}</a>
            <a href={authPathWithReturnTo('/signup', returnToPath)} className='bg-accent text-accent-foreground px-4 py-2 rounded-md hover:bg-accent/85 transition-colors'>{t('Join Cocreators')}</a>
          </div>
        </div>
      </div>
    </div>
  )
}
