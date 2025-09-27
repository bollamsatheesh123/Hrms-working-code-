export interface IAnnouncementItem {
  Title?: string;
  Message?: string;
  Priority?: string;
  Announceddate?: string; // or AnnouncedDate if that’s the internal field
  ExpiryDate?: string;
}
