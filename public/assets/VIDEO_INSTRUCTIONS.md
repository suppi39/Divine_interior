# 3D Video Background Instructions

## Where to Place Your 3D Interior Video

To use a 3D video background on the hero section, save your video file(s) here:

### Primary Video (MP4 format - recommended):
- **Path**: `public/assets/hero-video.mp4`

### Alternative Format (WebM - optional, for better compression):
- **Path**: `public/assets/hero-video.webm`

## Video Requirements

- **Format**: MP4 (H.264) or WebM
- **Recommended Resolution**: 1920x1080 (Full HD) or higher
- **Aspect Ratio**: 16:9 or wider (will be cropped to fit)
- **File Size**: Keep under 10-15MB for fast loading (use compression if needed)
- **Duration**: 10-30 seconds (will loop automatically)
- **Content**: 3D interior walkthrough or animated interior visualization

## How It Works

1. The video will automatically play on page load (muted, looping)
2. If the video file is not found, it will fallback to the hero image (`hero.jpg`)
3. The video has a dark overlay to ensure text readability
4. The video also appears in the hero card on the right side

## Testing

After adding your video file:
1. Refresh the browser at `http://localhost:5173/`
2. The video should start playing automatically
3. If you see the fallback image instead, check:
   - File name matches exactly: `hero-video.mp4`
   - File is in the correct folder: `public/assets/`
   - Browser console for any errors

## Video Compression Tips

If your video file is too large:
- Use HandBrake or FFmpeg to compress
- Target bitrate: 2-5 Mbps for good quality/size balance
- Reduce resolution if needed (but maintain 16:9 aspect ratio)
