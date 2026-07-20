import { execFile } from 'child_process';
import ffmpegPath from 'ffmpeg-static';
import path from 'path';

const VIDEO_PATH = path.join(process.cwd(), 'public', 'video', 'Animate_storyboard_sequence_to_v…_202607201315_gwr_video_mvp.mp4');
const OUT_PATH = path.join(process.cwd(), 'public', 'video', 'optimized_scrub.mp4');

console.log('Optimizing video for smooth scrubbing...');

const args = [
  '-i', VIDEO_PATH,
  '-g', '1', // Every frame is a keyframe for perfect backwards scrubbing
  '-c:v', 'libx264',
  '-preset', 'ultrafast',
  '-crf', '18',
  '-y',
  OUT_PATH
];

execFile(ffmpegPath, args, (error, stdout, stderr) => {
  if (error) {
    console.error('Error optimizing video:', error);
    return;
  }
  console.log('Video optimized successfully! Ready for butter-smooth scrubbing.');
});
