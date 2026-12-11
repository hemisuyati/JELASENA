import React, { useState } from 'react';
import { VisualKey } from '../types/jelasena';

interface HistoricalVisualProps {
  visualKey: VisualKey;
  alt: string;
  className?: string;
  caption?: string;
}

export const GENERATED_IMAGES: Record<string, string> = {
  peta_kuno: '/src/assets/images/peta_kuno_nusantara_1796971492126.jpg',
  penjelajah: '/src/assets/images/ilustrasi_penjelajah_nusantara_1796971491812.jpg',
  prambanan: '/src/assets/images/candi_prambanan_hindu_1796971492395.jpg',
  borobudur: '/src/assets/images/candi_borobudur_buddha_1796971492906.jpg',
  demak: '/src/assets/images/masjid_agung_demak_islam_1796971491913.jpg',
  prasasti_arca: '/src/assets/images/prasasti_arca_pusaka_1796971493737.jpg',
  svg_kutai: '/src/assets/images/kerajaan_kutai_yupa_1796972379286.jpg',
  svg_majapahit: '/src/assets/images/kerajaan_majapahit_trowulan_1796972380107.jpg',
  svg_sriwijaya: '/src/assets/images/kerajaan_sriwijaya_maritim_1796972378080.jpg',
  svg_gowa_tallo: '/src/assets/images/kesultanan_gowa_tallo_phinisi_1796972378393.jpg',
  svg_ternate_tidore: '/src/assets/images/kesultanan_ternate_tidore_rempah_1796972379184.jpg',
  svg_tradisi: '/src/assets/images/tradisi_lokal_nusantara_1796972380619.jpg',
};

function SvgArtwork({ visualKey }: { visualKey: VisualKey }) {
  switch (visualKey) {
    case 'svg_kutai':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bgKutai" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E6C8" />
              <stop offset="100%" stopColor="#D7BA8A" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#bgKutai)" />
          <path d="M0 215 Q100 195 200 215 T400 210 L400 280 L0 280 Z" fill="#8C6239" opacity="0.45" />
          <path d="M0 232 Q120 218 240 235 T400 230 L400 280 L0 280 Z" fill="#5D3A1A" opacity="0.7" />
          {/* Tiga Tugu Prasasti Yupa */}
          {[110, 195, 280].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${idx === 1 ? 65 : 85})`}>
              <rect x="-20" y="0" width="40" height={idx === 1 ? 145 : 125} rx="6" fill="#6E5544" stroke="#3E2718" strokeWidth="2.5" />
              <path d="M-20 12 Q0 -8 20 12" fill="#8B6F56" stroke="#3E2718" strokeWidth="2" />
              <line x1="-11" y1="28" x2="11" y2="28" stroke="#E8D7B9" strokeWidth="2" />
              <line x1="-11" y1="40" x2="8" y2="40" stroke="#E8D7B9" strokeWidth="2" />
              <line x1="-11" y1="52" x2="11" y2="52" stroke="#E8D7B9" strokeWidth="2" />
              <line x1="-11" y1="64" x2="6" y2="64" stroke="#E8D7B9" strokeWidth="2" />
            </g>
          ))}
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            PRASASTI YUPA · KUTAI MARTADIPURA
          </text>
        </svg>
      );

    case 'svg_tarumanegara':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EFE0C1" />
          <path d="M0 210 Q180 185 400 215 L400 280 L0 280 Z" fill="#6F8A73" opacity="0.4" />
          {/* Batu Prasasti Ciaruteun dengan sepasang telapak kaki */}
          <path d="M110 225 C95 160 125 75 200 68 C275 62 308 145 292 225 Z" fill="#7D6857" stroke="#3E2718" strokeWidth="3" />
          <ellipse cx="172" cy="148" rx="18" ry="30" transform="rotate(-12 172 148)" fill="#E6D2AE" stroke="#4A2C16" strokeWidth="2" />
          <ellipse cx="225" cy="142" rx="18" ry="30" transform="rotate(10 225 142)" fill="#E6D2AE" stroke="#4A2C16" strokeWidth="2" />
          {[-12, -5, 2, 9, 15].map((dx, i) => (
            <circle key={`l${i}`} cx={167 + dx} cy={112 + Math.abs(dx) * 0.2} r="3.5" fill="#E6D2AE" stroke="#4A2C16" strokeWidth="1.2" />
          ))}
          {[-14, -7, 0, 7, 13].map((dx, i) => (
            <circle key={`r${i}`} cx={230 + dx} cy={106 + Math.abs(dx) * 0.2} r="3.5" fill="#E6D2AE" stroke="#4A2C16" strokeWidth="1.2" />
          ))}
          <text x="200" y="36" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            PRASASTI CIARUTEUN · TARUMANEGARA
          </text>
        </svg>
      );

    case 'svg_kalingga':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F4E5C7" />
          <circle cx="200" cy="140" r="78" fill="#E8CD96" stroke="#8A5A2B" strokeWidth="3" />
          {/* Timbangan Keadilan Ratu Shima */}
          <rect x="195" y="75" width="10" height="125" rx="3" fill="#5D3A1A" />
          <rect x="155" y="198" width="90" height="14" rx="4" fill="#5D3A1A" />
          <line x1="125" y1="100" x2="275" y2="100" stroke="#4A2C16" strokeWidth="5" strokeLinecap="round" />
          <line x1="128" y1="100" x2="110" y2="148" stroke="#6E4726" strokeWidth="2" />
          <line x1="128" y1="100" x2="146" y2="148" stroke="#6E4726" strokeWidth="2" />
          <path d="M104 148 Q128 168 152 148 Z" fill="#B45309" stroke="#4A2C16" strokeWidth="2" />
          <line x1="272" y1="100" x2="254" y2="148" stroke="#6E4726" strokeWidth="2" />
          <line x1="272" y1="100" x2="290" y2="148" stroke="#6E4726" strokeWidth="2" />
          <path d="M248 148 Q272 168 296 148 Z" fill="#B45309" stroke="#4A2C16" strokeWidth="2" />
          <text x="200" y="36" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            NERACA KEADILAN RATU SHIMA · KALINGGA
          </text>
        </svg>
      );

    case 'svg_kediri':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F3E3C3" />
          {/* Gulungan Karya Sastra Bharatayuddha & Candi Penataran */}
          <rect x="85" y="72" width="230" height="148" rx="10" fill="#FFF8EA" stroke="#784B24" strokeWidth="3" />
          <rect x="70" y="64" width="20" height="164" rx="8" fill="#8C5828" stroke="#4A2C16" strokeWidth="2" />
          <rect x="310" y="64" width="20" height="164" rx="8" fill="#8C5828" stroke="#4A2C16" strokeWidth="2" />
          <path d="M120 112 H280 M120 136 H260 M120 160 H272 M120 184 H235" stroke="#8A5A2B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="88" r="10" fill="#B45309" />
          <text x="200" y="38" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            KITAB SASTRA & RAMALAN JAYABAYA · KEDIRI
          </text>
        </svg>
      );

    case 'svg_singosari':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EFE0C2" />
          {/* Candi Singosari Silhouette */}
          <rect x="135" y="185" width="130" height="45" fill="#7D6452" stroke="#3E2718" strokeWidth="2.5" />
          <rect x="155" y="120" width="90" height="65" fill="#8E7360" stroke="#3E2718" strokeWidth="2.5" />
          <polygon points="150,120 200,56 250,120" fill="#6F5746" stroke="#3E2718" strokeWidth="2.5" />
          <rect x="184" y="142" width="32" height="43" fill="#3E2718" />
          <polygon points="180,104 200,72 220,104" fill="#9E806A" stroke="#3E2718" strokeWidth="2" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            CANDI SINGOSARI · KERTANEGARA
          </text>
        </svg>
      );

    case 'svg_majapahit':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F6E6C4" />
          {/* Surya Majapahit */}
          <g transform="translate(200, 148)">
            {Array.from({ length: 8 }).map((_, i) => (
              <polygon
                key={i}
                points="-12,-46 0,-84 12,-46"
                fill="#B45309"
                stroke="#4A2C16"
                strokeWidth="2"
                transform={`rotate(${i * 45})`}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <polygon
                key={`s${i}`}
                points="-7,-44 0,-66 7,-44"
                fill="#D97706"
                stroke="#4A2C16"
                strokeWidth="1.5"
                transform={`rotate(${i * 45 + 22.5})`}
              />
            ))}
            <circle cx="0" cy="0" r="44" fill="#FFF4D6" stroke="#78350F" strokeWidth="4" />
            <circle cx="0" cy="0" r="28" fill="#FDE68A" stroke="#9A4206" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fill="#4A2C16" fontSize="13" fontWeight="700" fontFamily="serif">
              PALAPA
            </text>
          </g>
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            SURYA MAJAPAHIT · HAYAM WURUK & GAJAH MADA
          </text>
        </svg>
      );

    case 'svg_sriwijaya':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EFE2C6" />
          {/* Ombak Laut Nusantara */}
          <path d="M0 205 Q50 188 100 205 T200 205 T300 205 T400 205 L400 280 L0 280 Z" fill="#5E7A82" opacity="0.65" />
          <path d="M0 225 Q50 210 100 225 T200 225 T300 225 T400 225 L400 280 L0 280 Z" fill="#3F5C66" opacity="0.8" />
          {/* Kapal Dagang Maritim Sriwijaya */}
          <path d="M95 190 L305 190 L275 216 L125 216 Z" fill="#6D3E1E" stroke="#3B1E0D" strokeWidth="2.5" />
          <rect x="195" y="75" width="7" height="115" fill="#4A2C16" />
          <rect x="145" y="102" width="5" height="88" fill="#4A2C16" />
          <path d="M202 82 Q265 118 258 168 L202 168 Z" fill="#FAF0DC" stroke="#784B24" strokeWidth="2" />
          <path d="M150 108 Q190 128 188 168 L150 168 Z" fill="#F2DFBA" stroke="#784B24" strokeWidth="2" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            ARMADA MARITIM · KERAJAAN SRIWIJAYA
          </text>
        </svg>
      );

    case 'svg_samudra_pasai':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F3E5CA" />
          {/* Dirham Emas Samudra Pasai */}
          <circle cx="155" cy="145" r="58" fill="#D99B26" stroke="#6B4212" strokeWidth="4" />
          <circle cx="155" cy="145" r="46" fill="none" stroke="#FFF3C4" strokeWidth="2" strokeDasharray="4 4" />
          <text x="155" y="142" textAnchor="middle" fill="#4A2C16" fontSize="13" fontWeight="700" fontFamily="serif">DIRHAM</text>
          <text x="155" y="160" textAnchor="middle" fill="#4A2C16" fontSize="11" fontFamily="serif">PASAI</text>
          {/* Hikayat Raja Pasai */}
          <rect x="235" y="92" width="90" height="112" rx="6" fill="#784722" stroke="#3E2718" strokeWidth="2.5" />
          <rect x="245" y="102" width="70" height="92" rx="3" fill="#FBF2DF" />
          <line x1="255" y1="124" x2="305" y2="124" stroke="#784722" strokeWidth="2.5" />
          <line x1="255" y1="142" x2="298" y2="142" stroke="#784722" strokeWidth="2.5" />
          <line x1="255" y1="160" x2="302" y2="160" stroke="#784722" strokeWidth="2.5" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            KOIN DIRHAM & HIKAYAT · SAMUDRA PASAI
          </text>
        </svg>
      );

    case 'svg_aceh':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F2E2C4" />
          {/* Kubah Masjid Raya & Meriam Lada Sicupak */}
          <path d="M125 148 C125 90 275 90 275 148 Z" fill="#4B382A" stroke="#2C1B10" strokeWidth="2.5" />
          <line x1="200" y1="74" x2="200" y2="95" stroke="#B45309" strokeWidth="3" />
          <rect x="115" y="148" width="170" height="68" fill="#FAF0DC" stroke="#5D3A1A" strokeWidth="2.5" />
          <path d="M150 216 V174 A20 20 0 0 1 190 174 V216 Z" fill="#8C5828" />
          <path d="M210 216 V174 A20 20 0 0 1 250 174 V216 Z" fill="#8C5828" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            KESULTANAN ACEH · SULTAN ISKANDAR MUDA
          </text>
        </svg>
      );

    case 'svg_banten':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F4E6CA" />
          {/* Menara Masjid Agung Banten */}
          <rect x="165" y="210" width="70" height="24" fill="#A66B46" stroke="#4A2C16" strokeWidth="2" />
          <rect x="180" y="95" width="40" height="115" fill="#EFE0C6" stroke="#5D3A1A" strokeWidth="2.5" />
          <polygon points="175,95 200,66 225,95" fill="#8C4627" stroke="#4A2C16" strokeWidth="2" />
          <rect x="193" y="120" width="14" height="22" rx="7" fill="#5D3A1A" />
          <rect x="193" y="160" width="14" height="22" rx="7" fill="#5D3A1A" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            MENARA BANTEN · SULTAN AGENG TIRTAYASA
          </text>
        </svg>
      );

    case 'svg_ternate_tidore':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EFE0C1" />
          {/* Gunung Api Kembar Ternate-Tidore & Cengkih */}
          <polygon points="40,220 135,92 230,220" fill="#6F7D5C" stroke="#3E2718" strokeWidth="2" />
          <polygon points="170,220 265,104 360,220" fill="#5C6B4B" stroke="#3E2718" strokeWidth="2" />
          <circle cx="200" cy="182" r="24" fill="#B45309" stroke="#4A2C16" strokeWidth="2" />
          <text x="200" y="187" textAnchor="middle" fill="#FFF7E6" fontSize="10" fontWeight="700">REMPAH</text>
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            KEPULAUAN REMPAH · TERNATE & TIDORE
          </text>
        </svg>
      );

    case 'svg_gowa_tallo':
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F3E4C6" />
          {/* Benteng Somba Opu & Kapal Phinisi */}
          <path d="M0 212 Q100 198 200 212 T400 212 L400 280 L0 280 Z" fill="#5E7A82" opacity="0.7" />
          <path d="M120 192 L285 192 L262 214 L142 214 Z" fill="#78421B" stroke="#3B1E0D" strokeWidth="2" />
          <line x1="175" y1="86" x2="175" y2="192" stroke="#4A2C16" strokeWidth="5" />
          <line x1="230" y1="100" x2="230" y2="192" stroke="#4A2C16" strokeWidth="4" />
          <polygon points="178,90 224,168 178,168" fill="#FFF6E3" stroke="#784B24" strokeWidth="2" />
          <polygon points="233,104 275,168 233,168" fill="#F5E4C3" stroke="#784B24" strokeWidth="2" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            GOWA-TALLO · SULTAN HASANUDDIN
          </text>
        </svg>
      );

    case 'svg_tradisi':
    default:
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F4E6C8" />
          {/* Gunungan Wayang & Warisan Budaya */}
          <path d="M200 54 L270 190 L245 220 L155 220 L130 190 Z" fill="#9A5B25" stroke="#4A2C16" strokeWidth="3" />
          <path d="M200 74 L250 184 L232 206 L168 206 L150 184 Z" fill="#F6E3B4" stroke="#6E3B16" strokeWidth="2" />
          <circle cx="200" cy="145" r="22" fill="#B45309" />
          <text x="200" y="34" textAnchor="middle" fill="#4A2C16" fontSize="14" fontWeight="700" fontFamily="serif">
            TRADISI & BUDAYA NUSANTARA
          </text>
        </svg>
      );
  }
}

export const HistoricalVisual: React.FC<HistoricalVisualProps> = ({
  visualKey,
  alt,
  className = '',
  caption,
}) => {
  const [imgError, setImgError] = useState(false);
  const src = GENERATED_IMAGES[visualKey];

  return (
    <figure className={`overflow-hidden rounded-xl border border-[#D6C3A5] bg-[#EFE3CC] ${className}`}>
      {src && !imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#F4E6C8]">
          <SvgArtwork visualKey={visualKey} />
        </div>
      )}
      {caption && (
        <figcaption className="px-3 py-2 text-xs text-[#5C3D24] bg-[#F7ECDA] border-t border-[#E3D2B6]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
