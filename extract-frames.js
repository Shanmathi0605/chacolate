import { execFile } from 'child_process';
import ffmpegPath from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';

const VIDEO_PATH = path.join(process.cwd(), 'public', 'video', 'Chocolate_cube_cracks_open_202607201122_gwr_video_mvp.mp4');
const FRAMES_DIR = path.join(process.cwd(), 'public', 'frames');

// Ensure frames directory exists
if (!fs.existsSync(FRAMES_DIR)) {
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
}

console.log('Extracting frames to', FRAMES_DIR);
console.log('This might take a moment...');

// ffmpeg -i input.mp4 -q:v 2 public/frames/frame_%04d.jpg
const args = [
  '-i', VIDEO_PATH,
  '-q:v', '2', // High quality JPEG
  path.join(FRAMES_DIR, 'frame_%04d.jpg')
];

execFile(ffmpegPath, args, (error, stdout, stderr) => {
  if (error) {
    console.error('Error extracting frames:', error);
    return;
  }
  console.log('Frames extracted successfully!');
  
  // Count the frames extracted
  const frames = fs.readdirSync(FRAMES_DIR).filter(f => f.endsWith('.jpg'));
  console.log(`Extracted ${frames.length} frames.`);
});
