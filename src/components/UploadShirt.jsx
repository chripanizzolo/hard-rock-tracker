import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function UploadShirt({ cafeId, currentUrl, onUploaded }) {
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const fileExt = file.name.split('.').pop();
    const filePath = `${cafeId}-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('shirt-photos')
      .upload(filePath, file);

    if (uploadError) {
      console.error('Upload error:', uploadError);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from('shirt-photos')
      .getPublicUrl(filePath);

    const publicUrl = urlData.publicUrl;

    const { error: updateError } = await supabase
      .from('cafes')
      .update({ shirt_photo_url: publicUrl })
      .eq('id', cafeId);

    if (updateError) {
      console.error('Error saving photo URL:', updateError);
    } else {
      onUploaded(cafeId, publicUrl);
    }

    setUploading(false);
  }

  return (
    <div>
      {currentUrl && (
        <img
          src={currentUrl}
          alt="T-shirt"
          style={{ width: '80px', display: 'block', marginBottom: '4px' }}
        />
      )}
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
      {uploading && <p>Uploading...</p>}
    </div>
  );
}