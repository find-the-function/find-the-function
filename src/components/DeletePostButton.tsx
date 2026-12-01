'use client';

import { Button } from 'react-bootstrap';
import swal from 'sweetalert';
import { useRouter } from 'next/navigation';
import { deletePost } from '@/lib/dbActions';

export default function DeletePostButton({ id }: { id: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    const confirmed = await swal({
      title: 'Delete this event?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      buttons: ['Cancel', 'Delete'],
      dangerMode: true,
    });

    if (confirmed) {
      await deletePost(id);
      await swal('Deleted', 'Your event has been removed.', 'success', {
        timer: 1500,
      });
      router.refresh();
    }
  };

  return (
    <Button variant="danger" size="sm" onClick={handleDelete}>
      Delete
    </Button>
  );
}