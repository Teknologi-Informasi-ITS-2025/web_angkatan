'use client'

import React, { useEffect, useState, useRef } from 'react'
import { createPortal } from 'react-dom'

import Image from 'next/image'

import Instagram from '@/components/atoms/button/InstagramButtonLink'
import LinkedInButtonLink from '@/components/atoms/button/LinkedInButtonLink'
import SpotifyEmbed from '@/components/molecules/SpotifyEmbed'

import ProfileImage from './card.jpg'
import ProfileImageBack from './image.png'

const DisplayName = 'Izzat Ilham Wahyudi'
const DisplayNameBack = 'Azure/Zee'
import { read } from 'fs'
import { setUncaughtExceptionCaptureCallback } from 'process'

type MemberPopupProps = {
    isOpen: boolean
    onClose: () => void
}

const MemberPopup = ({ isOpen, onClose }: MemberPopupProps) => {
    const [showOverlay, setShowOverlay] = useState(true)
    const [showCard, setShowCard] = useState(false)
    const [ready, setReady] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)


    useEffect(() => {
        if (!isOpen) {
            setReady(false)
            return
        }

        requestAnimationFrame(() => {
            setReady(true)
        })
    }, [isOpen])

    useEffect(() => {
        if (!isOpen) return

        setShowOverlay(true)
        setShowCard(false)

        const revealVideo = setTimeout(() => {
            setShowOverlay(false)
        }, 3000)

        const revealCard = setTimeout(() => {
            setShowCard(true)
        }, 3000)

        return () => {
            clearTimeout(revealVideo)
            clearTimeout(revealCard)
        }
    }, [isOpen])

    useEffect(() => {
        if (!isOpen) {
            return
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])

    if (!isOpen || !ready) {
        return null
    }

    return createPortal(
        // PADA BAGIAN INI KAMU BOLEH MENGUBAH STYLE SESUKA HATI KAMU, TAPI JANGAN UBAH STRUKTUR DAN FUNGSI DARI KODE INI AGAR FUNGSI POPUP TETAP BERJALAN DENGAN BAIK
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto px-4 py-[5dvh]">
            <video
                ref={videoRef}
                muted
                autoPlay
                loop
                preload='auto'
                playsInline
                className="absolute inset-0 h-full w-full object-cover brightness-50"
            >
                <source src="/assets/videos/members/062/mzk.mp4" type="video/mp4" />
            </video>

            <div
                className={`
          absolute inset-0
          transition-opacity
          duration-[1000ms]
          pointer-events-none

          flex flex-col
          items-center
          justify-center
          text-center

          ${showOverlay ? 'opacity-100' : 'opacity-0'}
        `}
                style={{
                    background: `
            radial-gradient(
              circle at center,
              #ffd7a8 0%,
              #ffb36b 45%,
              #d97745 100%
            )
          `
                }}
            />
            <button
                type="button"
                aria-label="Close member detail"
                onClick={onClose}
                className="absolute inset-0 bg-black/6"
            />


            {showCard && (
                <div
                    className="
            border-purple-300/20
            bg-[#1e1e2e]/40 backdrop-blur-xl border-[#cba6f7]/20
            relative z-10
            max-h-[90dvh]
            w-full
            max-w-[720px]
            overflow-y-auto
            rounded-2xl
            border-2
            p-6
            text-white
            shadow-xl
            sm:p-8

            animate-[member-popup-show_800ms_ease-out]
          "
                >
                    <button
                        type="button"
                        aria-label="Close member detail"
                        onClick={onClose}
                        className="border-neutral-cs-10 hover:bg-neutral-cs-10/10 absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border text-xl leading-none"
                    >
                        x
                    </button>

                    <div className="group mb-5 cursor-pointer [perspective:1000px]">
                        <div className="relative h-120 w-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                            <div className="border-neutral-cs-10/40 absolute inset-0 overflow-hidden rounded-2xl border [backface-visibility:hidden]">
                                <Image src={ProfileImage} alt="Profile Image" className="h-full w-full object-cover object-center" />
                            </div>
                            <div className="border-neutral-cs-10/40 absolute inset-0 overflow-hidden rounded-2xl border [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                <Image src={ProfileImageBack} alt="Profile Image Back" className="h-full w-full object-cover object-center" />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start justify-between gap-4 pr-10">
                        <div>
                            <div className="group inline-block max-w-full cursor-pointer [perspective:1000px]">
                                <div className="relative grid duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                    <span aria-hidden="true" className="invisible col-start-1 row-start-1 px-5 py-1.5 text-xl font-black whitespace-nowrap sm:text-2xl">
                                        {DisplayName}
                                    </span>
                                    <span aria-hidden="true" className="invisible col-start-1 row-start-1 px-5 py-1.5 text-xl font-black whitespace-nowrap sm:text-2xl">
                                        {DisplayNameBack}
                                    </span>
                                    <div className="absolute inset-0 flex items-center justify-center rounded-full border border-[#cba6f7]/25 bg-[#181825] px-5 py-1.5 shadow-[0_0_15px_rgba(203,166,247,0.15)] [transform:rotateY(0deg)] [backface-visibility:hidden]">
                                        <h2 className="text-xl font-black whitespace-nowrap text-[#cba6f7] drop-shadow-[0_0_12px_rgba(203,166,247,0.4)] sm:text-2xl">
                                            {DisplayName}
                                        </h2>
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center rounded-full border border-[#cba6f7]/35 bg-[#241f38] px-5 py-1.5 shadow-[0_0_15px_rgba(203,166,247,0.25)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                        <span className="text-xl font-black whitespace-nowrap text-[#cba6f7] drop-shadow-[0_0_12px_rgba(203,166,247,0.4)] sm:text-2xl">
                                            {DisplayNameBack}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-2 text-sm font-semibold text-[#cdd6f4]/70">
                                5027251062 - Denpasar
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                        {/* UBAH USERNAME INSTAGRAM */}
                        <Instagram username="zee33e" />
                        {/* UBAH USERNAME LINKEDIN */}
                        <LinkedInButtonLink username="izzat-ilham-wahyudi-163644379" />
                    </div>

                    <div className="mt-6 grid gap-4 text-sm font-semibold sm:grid-cols-2">
                        <div
                            className="
            rounded-xl
            border
            border-[#cba6f7]/15
            bg-[#181825]/40
            p-4
          "
                        >
                            {/* UBAH HOBI KAMU */}
                            <p className="text-[#cba6f7] text-xs tracking-wide uppercase">Hobi</p>
                            <p className="mt-2">1. Drawing<br />2. Video Games<br />3. Timpa Teks/Meme making<br />4. Larping in the lab</p>
                        </div>
                        <div
                            className="
              rounded-xl
              border
              border-[#cba6f7]/15
              bg-[#181825]/40
              p-4
            "
                        >
                            {/* UBAH FUNFACT KAMU */}
                            <p className="text-[#cba6f7] text-xs tracking-wide uppercase">Fun Fact</p>
                            <p className="mt-2">1. I'm only into girls<br />2. More fluent in English than Indonesian<br />3. Gender sesuai kepercayaan masing-masing<br />4. Erm, I use Arch btw</p>
                        </div>
                    </div>

                    <div
                        className="
              mt-4
              rounded-xl
              border
              border-[#cba6f7]/15
              bg-[#181825]/40
              p-4
            "
                    >
                        {/* UBAH LAGU FAVORIT KAMU */}
                        <p className="text-[#cba6f7] text-xs font-bold tracking-wide uppercase">Lagu Favorit</p>
                        <p className="my-2 text-sm font-semibold">IDSMILE</p>
                        <p className="mt-1 text-sm font-semibold text-[#cdd6f4]/70">25-ji, Nightcord de. x MEIKO </p>

                        {/* UBAH URL SPOTIFY KAMU DENGAN LAGU FAVORIT MU */}
                        <SpotifyEmbed spotifyUrl="https://open.spotify.com/track/6D83eyksFpi3mIIs3KMWrS" />
                    </div>
                </div>
            )}
        </div>,
        document.body
    )
}

export default MemberPopup
