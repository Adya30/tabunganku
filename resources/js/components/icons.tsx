import { cn } from '@/lib/utils';

type IconProps = {
    className?: string;
};

function FaIcon({ name, className }: { name: string; className?: string }) {
    const classes = (className ?? '')
        .split(' ')
        .filter((token) => token !== '' && !/^(?:h|w)-/.test(token))
        .join(' ');

    return (
        <i
            className={cn('fa-solid', `fa-${name}`, classes)}
            aria-hidden="true"
        />
    );
}

export function MailIcon({ className }: IconProps) {
    return <FaIcon name="envelope" className={className} />;
}

export function LockIcon({ className }: IconProps) {
    return <FaIcon name="lock" className={className} />;
}

export function EyeIcon({ className }: IconProps) {
    return <FaIcon name="eye" className={className} />;
}

export function EyeOffIcon({ className }: IconProps) {
    return <FaIcon name="eye-slash" className={className} />;
}

export function FingerprintIcon({ className }: IconProps) {
    return <FaIcon name="fingerprint" className={className} />;
}

export function ShieldIcon({ className }: IconProps) {
    return <FaIcon name="shield-halved" className={className} />;
}

export function BoltIcon({ className }: IconProps) {
    return <FaIcon name="bolt" className={className} />;
}

export function ArrowLeftIcon({ className }: IconProps) {
    return <FaIcon name="arrow-left" className={className} />;
}

export function CheckIcon({ className }: IconProps) {
    return <FaIcon name="check" className={className} />;
}

export function AlertIcon({ className }: IconProps) {
    return <FaIcon name="circle-exclamation" className={className} />;
}

export function TrashIcon({ className }: IconProps) {
    return <FaIcon name="trash-can" className={className} />;
}

export function LogOutIcon({ className }: IconProps) {
    return <FaIcon name="right-from-bracket" className={className} />;
}

export function DeviceIcon({ className }: IconProps) {
    return <FaIcon name="mobile-screen-button" className={className} />;
}
