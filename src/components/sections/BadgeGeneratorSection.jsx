import React, { useEffect, useRef, useState } from 'react';
import { Download, ImagePlus, RotateCcw, Trash2 } from 'lucide-react';

const BADGE_TEMPLATES = {
  attending: {
    label: 'I am Attending',
    src: '/assets/images/badge-attending.jpg',
    filename: 'synclink-badge-attending.png'
  },
  volunteering: {
    label: 'I am Volunteering',
    src: '/assets/images/badge-volunteering.jpg',
    filename: 'synclink-badge-volunteering.png'
  }
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load image: ${src}`));
    img.src = src;
  });
}

export default function BadgeGeneratorSection() {
  const [role, setRole] = useState('attending');
  const [name, setName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);

  const template = BADGE_TEMPLATES[role];

  function resetAdjustments() {
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    setError('');
    setPhotoName(file.name);
    resetAdjustments();
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function clearPhoto() {
    setPhotoUrl('');
    setPhotoName('');
    resetAdjustments();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function renderBadge() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      try {
        const baseImg = await loadImage(template.src);
        const userImg = photoUrl ? await loadImage(photoUrl) : null;
        if (cancelled) return;

        const width = baseImg.naturalWidth || 819;
        const height = baseImg.naturalHeight || 1024;
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(baseImg, 0, 0, width, height);

        if (userImg) {
          const cx = width * 0.5;
          const cy = height * 0.5557;
          const radius = width * 0.2015;

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();

          ctx.fillStyle = '#EAF4FB';
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          const boxSize = radius * 2;
          const baseScale = Math.max(boxSize / userImg.width, boxSize / userImg.height);
          const drawW = userImg.width * baseScale * zoom;
          const drawH = userImg.height * baseScale * zoom;
          const shiftX = (offsetX / 100) * boxSize;
          const shiftY = (offsetY / 100) * boxSize;
          ctx.drawImage(userImg, cx - drawW / 2 + shiftX, cy - drawH / 2 + shiftY, drawW, drawH);
          ctx.restore();
        }

        const trimmedName = name.trim();
        if (trimmedName) {
          ctx.save();
          ctx.fillStyle = '#0A2235';
          ctx.font = `800 ${Math.round(width * 0.052)}px "DM Sans", "Segoe UI", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(trimmedName, width * 0.5, height * 0.802, width * 0.82);
          ctx.restore();
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Badge render failed:', err);
          setError('Could not render badge preview.');
        }
      }
    }

    renderBadge();
    return () => { cancelled = true; };
  }, [template.src, photoUrl, name, zoom, offsetX, offsetY]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setError('');
    try {
      const link = document.createElement('a');
      link.download = template.filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Badge download failed:', err);
      setError('Could not download the badge image. Please try again.');
    }
  }

  return (
    <section className="section badge-section badge-section-poster" id="badges" aria-labelledby="badges-title">
      <div className="container">
        <div className="badge-generator-card">
          <div className="badge-generator-controls">
            <div className="stack">
              <p className="eyebrow">Digital recognition</p>
              <h2 className="section-title" id="badges-title">Create your event badge</h2>
              <p className="lead">
                Choose Attending or Volunteering, add your name and photo, and download your personalized SYNCLINK badge.
              </p>
            </div>

            <div className="badge-role-group" role="radiogroup" aria-label="Badge role">
              {Object.entries(BADGE_TEMPLATES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={role === key}
                  className={`badge-role-btn${role === key ? ' is-active' : ''}`}
                  onClick={() => setRole(key)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="badge-form-fields">
              <label className="badge-field">
                <span>Your Name</span>
                <input
                  type="text"
                  maxLength={36}
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <div className="badge-field">
                <span>Your Photo</span>
                <div className="badge-upload-row">
                  <label className="badge-upload-btn">
                    <ImagePlus size={16} aria-hidden="true" />
                    <span>{photoName ? 'Change photo' : 'Upload photo'}</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      hidden
                    />
                  </label>
                  {photoUrl && (
                    <button type="button" className="badge-clear-btn" onClick={clearPhoto} aria-label="Remove uploaded photo">
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
                {photoName && <small className="badge-file-name">{photoName}</small>}
              </div>

              {photoUrl && (
                <div className="badge-adjust-panel" aria-label="Adjust photo fit">
                  <div className="badge-adjust-header">
                    <span>Adjust Photo Fit</span>
                    <button type="button" className="badge-reset-btn" onClick={resetAdjustments}>
                      <RotateCcw size={13} aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <label className="badge-slider-row">
                    <span>Size / Zoom ({zoom.toFixed(2)}×)</span>
                    <input
                      type="range"
                      min="0.6"
                      max="2.5"
                      step="0.05"
                      value={zoom}
                      onChange={(event) => setZoom(Number(event.target.value))}
                    />
                  </label>
                  <label className="badge-slider-row">
                    <span>Left / Right</span>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      step="1"
                      value={offsetX}
                      onChange={(event) => setOffsetX(Number(event.target.value))}
                    />
                  </label>
                  <label className="badge-slider-row">
                    <span>Up / Down</span>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      step="1"
                      value={offsetY}
                      onChange={(event) => setOffsetY(Number(event.target.value))}
                    />
                  </label>
                </div>
              )}
            </div>

            {error && <p className="badge-error" role="alert">{error}</p>}

            <button
              type="button"
              className="btn btn-primary badge-download-btn"
              onClick={handleDownload}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Badge</span>
            </button>
          </div>

          <div className="badge-preview-stage">
            <div className="badge-canvas-preview">
              <canvas
                ref={canvasRef}
                width={819}
                height={1024}
                className="badge-preview-canvas"
                aria-label={`Live preview of ${template.label} badge`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
