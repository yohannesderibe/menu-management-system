export interface Props {
  item: MenuItemData;
  index: number;
  anchorEl: HTMLElement | null;
  onMenuOpen: (e: React.MouseEvent<HTMLElement>, index: number) => void;
  onMenuClose: (index: number) => void;
  onView: (id: string) => void;
  onQRManage: (id: string) => void;
  onEdit: (id: string) => void;
  onCategory: (id: string) => void;
  onMenuManage: (id: string) => void;
  onDisable: (id: string, currentStatus: boolean) => void;
  onStatusToggle: (id: string, currentStatus: boolean) => void;
  onToggleSpecial: () => void; // ✅ Add callback for special toggle
  onDeleteSuccess?: (id: string) => void; // ✅ added optional prop
}

export interface MenuItemData {
  id: string;
  imageUrl: string;
  name: string;
  ingredients: string;
  categoryName: string;
  price: number;
  isActive: boolean;
  isSpecial: boolean;
}