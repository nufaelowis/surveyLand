interface IconBoxProps {
  icon: React.ElementType;
  bgClass: string;
  iconClass: string;
}
export default function IconBox({ icon: Icon, bgClass, iconClass }: IconBoxProps) {
  return (
    <div className={`p-3 rounded-2xl shrink-0 ${bgClass}`}>
      <Icon size={23} className={iconClass} />
    </div>
  );
}
