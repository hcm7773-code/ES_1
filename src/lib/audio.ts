/**
 * Helper to play audio from base64 string
 */
export async function playBase64Audio(base64Data: string, sampleRate = 24000): Promise<void> {
  try {
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Standard WAV/MP3 header check or raw PCM fallback
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate });

    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    // Try standard decodeAudioData first
    try {
      const decodedData = await audioContext.decodeAudioData(bytes.buffer.slice(0));
      const source = audioContext.createBufferSource();
      source.buffer = decodedData;
      source.connect(audioContext.destination);
      source.start();
      return;
    } catch {
      // If raw PCM 16-bit mono
      const pcm16 = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
      const float32 = new Float32Array(pcm16.length);
      for (let i = 0; i < pcm16.length; i++) {
        float32[i] = pcm16[i] / 32768;
      }
      const buffer = audioContext.createBuffer(1, float32.length, sampleRate);
      buffer.getChannelData(0).set(float32);

      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.start();
    }
  } catch (err) {
    console.error('Audio playback error:', err);
    throw err;
  }
}
