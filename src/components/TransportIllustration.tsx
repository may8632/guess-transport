import { useState } from 'react';
import type { TransportCategory, TransportId, TransportItem } from '../data/transports';
import airplanePhoto from '../assets/images/photo_transport_airplane_1797477122927.jpg';
import bicyclePhoto from '../assets/images/photo_transport_bicycle_1797477123821.jpg';
import busPhoto from '../assets/images/photo_transport_bus_1797477123116.jpg';
import hotAirBalloonPhoto from '../assets/images/photo_transport_hotairballoon_1797477123539.jpg';
import hsrPhoto from '../assets/images/photo_transport_hsr_1797477122467.jpg';
import shipPhoto from '../assets/images/photo_transport_ship_1797477121892.jpg';

const TRANSPORT_PHOTOS: Partial<Record<TransportId, string>> = {
  airplane: airplanePhoto,
  bicycle: bicyclePhoto,
  bus: busPhoto,
  hotairballoon: hotAirBalloonPhoto,
  hsr: hsrPhoto,
  ship: shipPhoto,
};

interface VehicleSvgProps {
  id: TransportId;
  className?: string;
}

export function TransportMedia({
  item,
  className = 'w-full h-full',
}: {
  item: TransportItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const resolvedPhotoSrc =
    TRANSPORT_PHOTOS[item.id] ??
    (item.photoUrl
      ? `${import.meta.env.BASE_URL}${item.photoUrl.replace(/^\/+/, '')}`
      : undefined);

  if (resolvedPhotoSrc && !failed) {
    return (
      <img
        src={resolvedPhotoSrc}
        alt={`${item.zh} (${item.en})`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }

  return <TransportIllustration id={item.id} className={className} />;
}

export function TransportIllustration({ id, className = 'w-full h-full' }: VehicleSvgProps) {
  switch (id) {
    case 'bicycle':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="96" width="180" height="24" rx="4" fill="#E2E8F0" />
          <circle cx="48" cy="78" r="22" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="48" cy="78" r="14" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="132" cy="78" r="22" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="132" cy="78" r="14" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M48 78 L82 78 L112 46 L68 46 Z" fill="none" stroke="#2563EB" strokeWidth="5" strokeLinejoin="round" />
          <path d="M68 46 L63 34 M112 46 L132 78 M112 46 L116 32 L126 32" fill="none" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="54" y="31" width="18" height="6" rx="3" fill="#0F172A" />
          <circle cx="82" cy="78" r="6" fill="#0F172A" />
          <circle cx="48" cy="78" r="4" fill="#0F172A" />
          <circle cx="132" cy="78" r="4" fill="#0F172A" />
        </svg>
      );

    case 'bus':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="98" width="180" height="22" rx="4" fill="#E2E8F0" />
          <rect x="20" y="32" width="140" height="58" rx="10" fill="#DC2626" stroke="#0F172A" strokeWidth="3" />
          <rect x="20" y="72" width="140" height="10" fill="#B91C1C" />
          <rect x="30" y="42" width="26" height="22" rx="3" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="62" y="42" width="26" height="22" rx="3" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="94" y="42" width="26" height="22" rx="3" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="126" y="42" width="24" height="28" rx="3" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="148" y="76" width="8" height="6" rx="2" fill="#FDE047" />
          <circle cx="52" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="52" cy="92" r="4" fill="#94A3B8" />
          <circle cx="128" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="128" cy="92" r="4" fill="#94A3B8" />
        </svg>
      );

    case 'taxi':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="98" width="180" height="22" rx="4" fill="#E2E8F0" />
          <rect x="76" y="30" width="26" height="10" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M46 60 L60 40 L118 40 L134 60 L154 64 L154 88 L26 88 L26 64 Z" fill="#FBBF24" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M54 58 L64 44 L86 44 L86 58 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <path d="M92 58 L92 44 L114 44 L126 58 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <rect x="64" y="68" width="10" height="6" fill="#0F172A" />
          <rect x="74" y="74" width="10" height="6" fill="#0F172A" />
          <rect x="84" y="68" width="10" height="6" fill="#0F172A" />
          <rect x="94" y="74" width="10" height="6" fill="#0F172A" />
          <rect x="104" y="68" width="10" height="6" fill="#0F172A" />
          <circle cx="52" cy="90" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="52" cy="90" r="4" fill="#CBD5E1" />
          <circle cx="128" cy="90" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="128" cy="90" r="4" fill="#CBD5E1" />
        </svg>
      );

    case 'subway':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <path d="M18 96 Q90 22 162 96" fill="#CBD5E1" opacity="0.45" />
          <rect x="14" y="96" width="152" height="10" rx="2" fill="#475569" />
          <rect x="24" y="42" width="132" height="50" rx="12" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
          <rect x="24" y="70" width="132" height="10" fill="#1D4ED8" />
          <rect x="34" y="50" width="24" height="16" rx="3" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="64" y="50" width="22" height="36" rx="2" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <line x1="75" y1="50" x2="75" y2="86" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="92" y="50" width="24" height="16" rx="3" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="122" y="50" width="24" height="16" rx="3" fill="#93C5FD" stroke="#0F172A" strokeWidth="2" />
          <circle cx="48" cy="95" r="6" fill="#0F172A" />
          <circle cx="64" cy="95" r="6" fill="#0F172A" />
          <circle cx="116" cy="95" r="6" fill="#0F172A" />
          <circle cx="132" cy="95" r="6" fill="#0F172A" />
        </svg>
      );

    case 'hsr':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="10" y="92" width="160" height="8" rx="2" fill="#64748B" />
          <line x1="16" y1="90" x2="164" y2="90" stroke="#0F172A" strokeWidth="2" />
          <path d="M18 46 L112 46 Q152 46 164 78 L164 86 L18 86 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 72 L160 72 L163 78 L18 78 Z" fill="#1D4ED8" />
          <path d="M114 52 Q138 52 148 66 L114 66 Z" fill="#0F172A" />
          <rect x="28" y="54" width="20" height="12" rx="3" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="54" y="54" width="20" height="12" rx="3" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="80" y="54" width="20" height="12" rx="3" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="12" y1="58" x2="24" y2="58" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="65" x2="20" y2="65" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'motorcycle':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="98" width="180" height="22" rx="4" fill="#E2E8F0" />
          <circle cx="46" cy="80" r="18" fill="none" stroke="#0F172A" strokeWidth="6" />
          <circle cx="46" cy="80" r="7" fill="#64748B" />
          <circle cx="134" cy="80" r="18" fill="none" stroke="#0F172A" strokeWidth="6" />
          <circle cx="134" cy="80" r="7" fill="#64748B" />
          <path d="M46 80 L76 62 L112 52 L134 80" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <path d="M52 54 L84 54 L106 44 L122 44 L120 68 L68 68 Z" fill="#EA580C" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M108 44 L118 32 L130 34" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <rect x="28" y="70" width="26" height="7" rx="3" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="126" cy="48" r="5" fill="#FDE047" stroke="#0F172A" strokeWidth="1.5" />
        </svg>
      );

    case 'firetruck':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="98" width="180" height="22" rx="4" fill="#E2E8F0" />
          <rect x="20" y="46" width="96" height="44" rx="4" fill="#DC2626" stroke="#0F172A" strokeWidth="3" />
          <path d="M116 40 L144 40 L158 60 L158 90 L116 90 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <rect x="124" y="48" width="22" height="16" rx="2" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <rect x="126" y="32" width="10" height="8" rx="2" fill="#3B82F6" stroke="#0F172A" strokeWidth="2" />
          <rect x="24" y="30" width="84" height="12" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
          <line x1="36" y1="30" x2="36" y2="42" stroke="#0F172A" strokeWidth="2" />
          <line x1="54" y1="30" x2="54" y2="42" stroke="#0F172A" strokeWidth="2" />
          <line x1="72" y1="30" x2="72" y2="42" stroke="#0F172A" strokeWidth="2" />
          <line x1="90" y1="30" x2="90" y2="42" stroke="#0F172A" strokeWidth="2" />
          <rect x="34" y="56" width="66" height="22" rx="2" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <circle cx="48" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="136" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
        </svg>
      );

    case 'ambulance':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="98" width="180" height="22" rx="4" fill="#E2E8F0" />
          <path d="M22 40 L122 40 L152 60 L156 90 L22 90 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="74" width="134" height="8" fill="#DC2626" />
          <path d="M118 46 L138 58 L118 58 Z" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="86" y="31" width="14" height="9" rx="2" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
          <rect x="54" y="50" width="8" height="20" rx="1" fill="#DC2626" />
          <rect x="48" y="56" width="20" height="8" rx="1" fill="#DC2626" />
          <circle cx="52" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="128" cy="92" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2" />
        </svg>
      );

    case 'ship':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <path d="M0 90 Q30 82 60 90 T120 90 T180 90 L180 120 L0 120 Z" fill="#93C5FD" />
          <path d="M20 72 L160 72 L144 96 L34 96 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="52" width="96" height="20" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="58" y="36" width="54" height="16" rx="2" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="70" y="20" width="14" height="16" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <circle cx="56" cy="62" r="3.5" fill="#1D4ED8" />
          <circle cx="72" cy="62" r="3.5" fill="#1D4ED8" />
          <circle cx="88" cy="62" r="3.5" fill="#1D4ED8" />
          <circle cx="104" cy="62" r="3.5" fill="#1D4ED8" />
          <circle cx="120" cy="62" r="3.5" fill="#1D4ED8" />
        </svg>
      );

    case 'sailboat':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <path d="M0 92 Q30 84 60 92 T120 92 T180 92 L180 120 L0 120 Z" fill="#93C5FD" />
          <line x1="90" y1="16" x2="90" y2="82" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 18 L140 76 L90 76 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M84 26 L46 76 L84 76 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M36 80 L144 80 L130 98 L48 98 Z" fill="#2563EB" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    case 'submarine':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="0" width="180" height="120" rx="8" fill="#E0F2FE" />
          <path d="M0 30 Q45 24 90 30 T180 30 L180 120 L0 120 Z" fill="#38BDF8" opacity="0.35" />
          <path d="M90 48 L90 22 L102 22" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <rect x="68" y="42" width="38" height="20" rx="4" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <ellipse cx="90" cy="74" rx="56" ry="20" fill="#FBBF24" stroke="#0F172A" strokeWidth="3" />
          <rect x="24" y="66" width="10" height="16" rx="2" fill="#D97706" stroke="#0F172A" strokeWidth="2" />
          <circle cx="66" cy="74" r="6" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <circle cx="90" cy="74" r="6" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <circle cx="114" cy="74" r="6" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'airplane':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="0" width="180" height="120" rx="8" fill="#EFF6FF" />
          <path d="M22 44 L44 64 L28 64 L16 44 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 62 L134 62 Q158 62 162 72 Q156 80 134 80 L28 80 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M74 72 L106 72 L86 98 L68 98 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M128 64 Q142 64 148 70 L128 70 Z" fill="#0F172A" />
          <circle cx="52" cy="70" r="2.5" fill="#1D4ED8" />
          <circle cx="66" cy="70" r="2.5" fill="#1D4ED8" />
          <circle cx="80" cy="70" r="2.5" fill="#1D4ED8" />
          <circle cx="94" cy="70" r="2.5" fill="#1D4ED8" />
          <circle cx="108" cy="70" r="2.5" fill="#1D4ED8" />
        </svg>
      );

    case 'helicopter':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="0" width="180" height="120" rx="8" fill="#EFF6FF" />
          <line x1="28" y1="26" x2="152" y2="26" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="90" y1="26" x2="90" y2="44" stroke="#0F172A" strokeWidth="4" />
          <line x1="30" y1="62" x2="72" y2="62" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          <line x1="28" y1="50" x2="28" y2="74" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="98" cy="64" rx="38" ry="22" fill="#059669" stroke="#0F172A" strokeWidth="3" />
          <path d="M102 46 Q130 46 134 66 L102 66 Z" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <path d="M74 86 L74 96 M122 86 L122 96 M62 96 L136 96" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'hotairballoon':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <rect x="0" y="0" width="180" height="120" rx="8" fill="#EFF6FF" />
          <path d="M90 12 C62 12 46 34 52 56 C58 74 74 82 78 86 L102 86 C106 82 122 74 128 56 C134 34 118 12 90 12 Z" fill="#F97316" stroke="#0F172A" strokeWidth="3" />
          <path d="M90 12 C76 12 68 34 72 56 C75 72 82 82 84 86 L96 86 C98 82 105 72 108 56 C112 34 104 12 90 12 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <line x1="80" y1="86" x2="82" y2="96" stroke="#0F172A" strokeWidth="2" />
          <line x1="100" y1="86" x2="98" y2="96" stroke="#0F172A" strokeWidth="2" />
          <rect x="78" y="96" width="24" height="14" rx="2" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'cablecar':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <path d="M0 112 L52 68 L112 112 Z" fill="#CBD5E1" />
          <path d="M64 112 L134 52 L180 112 Z" fill="#94A3B8" opacity="0.7" />
          <line x1="12" y1="30" x2="168" y2="16" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="90" y1="23" x2="90" y2="42" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="58" y="42" width="64" height="44" rx="8" fill="#1D4ED8" stroke="#0F172A" strokeWidth="3" />
          <rect x="66" y="50" width="20" height="18" rx="2" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="94" y="50" width="20" height="18" rx="2" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );
  }
}

export function MysteryEnvironmentBackdrop({
  category,
  className = 'w-full h-full',
}: {
  category: TransportCategory;
  className?: string;
}) {
  if (category === 'water') {
    return (
      <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
        <rect x="0" y="0" width="180" height="120" rx="8" fill="#EFF6FF" />
        <path d="M0 78 Q30 68 60 78 T120 78 T180 78 L180 120 L0 120 Z" fill="#BFDBFE" />
        <path d="M0 92 Q30 84 60 92 T120 92 T180 92 L180 120 L0 120 Z" fill="#60A5FA" opacity="0.65" />
        <circle cx="90" cy="48" r="22" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" strokeDasharray="4 4" />
        <text x="90" y="56" textAnchor="middle" fill="#1D4ED8" fontSize="24" fontWeight="700">
          ?
        </text>
      </svg>
    );
  }

  if (category === 'air') {
    return (
      <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
        <rect x="0" y="0" width="180" height="120" rx="8" fill="#F0F9FF" />
        <path d="M26 78 Q42 62 62 72 Q78 58 96 72 L24 78 Z" fill="#FFFFFF" />
        <path d="M114 40 Q128 28 144 36 Q158 26 168 38 L112 40 Z" fill="#FFFFFF" />
        <circle cx="90" cy="56" r="22" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="4 4" />
        <text x="90" y="64" textAnchor="middle" fill="#0284C7" fontSize="24" fontWeight="700">
          ?
        </text>
      </svg>
    );
  }

  if (category === 'rail') {
    return (
      <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
        <rect x="0" y="0" width="180" height="120" rx="8" fill="#F8FAFC" />
        <line x1="16" y1="92" x2="164" y2="92" stroke="#94A3B8" strokeWidth="3" />
        <line x1="16" y1="100" x2="164" y2="100" stroke="#64748B" strokeWidth="3" />
        <circle cx="90" cy="52" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
        <text x="90" y="60" textAnchor="middle" fill="#1D4ED8" fontSize="24" fontWeight="700">
          ?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
      <rect x="0" y="0" width="180" height="120" rx="8" fill="#F8FAFC" />
      <rect x="0" y="88" width="180" height="32" fill="#E2E8F0" />
      <line x1="18" y1="104" x2="46" y2="104" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="74" y1="104" x2="102" y2="104" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="104" x2="158" y2="104" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="90" cy="52" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
      <text x="90" y="60" textAnchor="middle" fill="#1D4ED8" fontSize="24" fontWeight="700">
        ?
      </text>
    </svg>
  );
}
