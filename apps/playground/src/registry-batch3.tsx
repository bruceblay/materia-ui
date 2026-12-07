import * as React from 'react'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  Command,
  CommandItem,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  Gauge,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
  Pagination,
  Skeleton,
  Spinner,
  Window,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen style={{ width: '100%', maxWidth: 440 }}>
      <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
      <CollapsibleContent>
        <div style={{ display: 'grid', gap: 4 }}>
          <div>Weapon · Buster Sword (ATK +18)</div>
          <div>Armor · Bronze Bangle (DEF +8)</div>
          <div>Accessory · Power Wrist (STR +10)</div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function ComboboxDemo() {
  const [value, setValue] = React.useState<string | null>('Fire')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Window>
        <Combobox value={value} onValueChange={setValue}>
          <ComboboxLabel>Equip Materia</ComboboxLabel>
          <ComboboxInput placeholder="Search Materia..." />
          <ComboboxContent>
            <ComboboxItem value="Fire">Fire</ComboboxItem>
            <ComboboxItem value="Ice">Ice</ComboboxItem>
            <ComboboxItem value="Bolt">Bolt</ComboboxItem>
            <ComboboxItem value="Restore">Restore</ComboboxItem>
            <ComboboxItem value="All">All</ComboboxItem>
            <ComboboxItem value="Enemy Skill">Enemy Skill</ComboboxItem>
            <ComboboxItem value="Bahamut">Bahamut</ComboboxItem>
          </ComboboxContent>
        </Combobox>
      </Window>
      <span className="mako-muted">Selected: {value ?? 'None'}</span>
    </div>
  )
}

function ContextMenuDemo() {
  const [action, setAction] = React.useState('Right-click the panel above')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 420 }}>
      <ContextMenu onAction={(val) => setAction(`Action: ${val}`)}>
        <ContextMenuTrigger>
          <Window>
            <div style={{ textAlign: 'center', padding: '14px 8px' }}>
              <div>Buster Sword</div>
              <div className="mako-muted">Right-click for commands</div>
            </div>
          </Window>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem value="Equip">Equip</ContextMenuItem>
          <ContextMenuItem value="Materia">Materia</ContextMenuItem>
          <ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem value="Remove">Remove</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <span className="mako-muted">{action}</span>
    </div>
  )
}

const DRAWER_PARTY = [
  {
    name: 'Cloud',
    fallback: 'CL',
    avatar: '/portraits/cloud.png',
    lv: 36,
    hp: 1756,
    maxHp: 1756,
    mp: 263,
    maxMp: 263,
    limit: 100,
  },
  {
    name: 'Barret',
    fallback: 'BR',
    avatar: '/portraits/barret.png',
    lv: 34,
    hp: 1840,
    maxHp: 1960,
    mp: 198,
    maxMp: 215,
    limit: 68,
  },
  {
    name: 'Cait Sith',
    fallback: 'CS',
    avatar: '/portraits/cait-sith.png',
    lv: 31,
    hp: 1210,
    maxHp: 1620,
    mp: 240,
    maxMp: 280,
    limit: 34,
  },
] as const

const BATTLE_HUD_PARTY = [
  { name: 'Cloud', hp: 2345, maxHp: 2345, mp: 559, maxMp: 559, limit: 22, atb: 100 },
  { name: 'Cait Sith', hp: 2080, maxHp: 2080, mp: 590, maxMp: 590, limit: 100, atb: 92 },
  { name: 'Barret', hp: 2067, maxHp: 2067, mp: 458, maxMp: 458, limit: 70, atb: 84 },
] as const

const HUD_COL_HEADER: React.CSSProperties = {
  fontFamily: 'var(--mako-font-label)',
  fontSize: 13,
  letterSpacing: '0.04em',
  color: '#dce8f6',
  textShadow: '2px 2px 0 #000',
  lineHeight: 1,
}

function DrawerDemo() {
  const [battleAction, setBattleAction] = React.useState('Cloud is ready')
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <Drawer side="right">
        <DrawerTrigger>Party Status</DrawerTrigger>
        <DrawerContent frameless>
          <Window compact>
            <DrawerTitle>Active Party</DrawerTitle>
            <DrawerDescription className="mako-muted">
              Sector 7 · 3 Members Ready
            </DrawerDescription>
          </Window>

          <Window
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{ display: 'grid', gap: 18 }}>
              {DRAWER_PARTY.map((member) => (
                <div
                  key={member.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '78px 1fr',
                    gap: 14,
                    alignItems: 'center',
                  }}
                >
                  <Avatar size="md">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.fallback}</AvatarFallback>
                  </Avatar>
                  <div style={{ display: 'grid', gap: 3 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                      }}
                    >
                      <span>{member.name}</span>
                      <span>
                        <span className="mako-label" style={{ marginRight: 6 }}>
                          LV
                        </span>
                        <span className="mako-num">{member.lv}</span>
                      </span>
                    </div>
                    <Gauge
                      variant="hp"
                      label="HP"
                      value={member.hp}
                      max={member.maxHp}
                    />
                    <Gauge
                      variant="mp"
                      label="MP"
                      value={member.mp}
                      max={member.maxMp}
                    />
                    <Gauge
                      variant="limit"
                      label="LIMIT"
                      value={member.limit}
                      max={100}
                      showValues={false}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 6 }}>
              <DrawerClose>Close</DrawerClose>
            </div>
          </Window>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger>Battle HUD</DrawerTrigger>
        <DrawerContent frameless>
          <div
            style={{
              width: '100%',
              maxWidth: 820,
              margin: '0 auto 14px',
              display: 'grid',
              gap: 8,
            }}
          >
            <Window
              compact
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <DrawerTitle style={{ color: 'var(--mako-ink)' }}>
                {battleAction}
              </DrawerTitle>
              <DrawerClose>Dismiss</DrawerClose>
            </Window>

            <div
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: '290px 1fr',
                gap: 0,
                alignItems: 'stretch',
              }}
            >
              {/* Left panel: NAME */}
              <Window
                compact
                style={{
                  display: 'grid',
                  alignContent: 'start',
                  gap: 6,
                  padding: '8px 14px 12px',
                }}
              >
                <div style={HUD_COL_HEADER}>NAME</div>
                <div style={{ display: 'grid', gap: 10, paddingTop: 4 }}>
                  {BATTLE_HUD_PARTY.map((m) => (
                    <div key={m.name} style={{ lineHeight: 0.95 }}>
                      {m.name}
                    </div>
                  ))}
                </div>
              </Window>

              {/* Floating overlapping Command menu */}
              <Window
                compact
                style={{
                  position: 'absolute',
                  left: 146,
                  top: 6,
                  zIndex: 5,
                  minWidth: 138,
                  padding: '6px 14px 8px 18px',
                }}
              >
                <Command
                  aria-label="Battle commands"
                  defaultValue="Limit"
                  onValueChange={(cmd) => {
                    if (cmd) setBattleAction(`Cloud selected ${cmd}!`)
                  }}
                >
                  <CommandItem value="Limit">
                    <span className="mako-limit-text" aria-label="Limit">
                      <span>L</span>
                      <span>i</span>
                      <span>m</span>
                      <span>i</span>
                      <span>t</span>
                    </span>
                  </CommandItem>
                  <CommandItem value="Magic">Magic</CommandItem>
                  <CommandItem value="Summon">Summon</CommandItem>
                  <CommandItem value="Item">Item</CommandItem>
                </Command>
              </Window>

              {/* Right panel: HP / MP / LIMIT / TIME */}
              <Window
                compact
                style={{
                  display: 'grid',
                  alignContent: 'start',
                  gap: 6,
                  padding: '8px 16px 12px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '152px 68px 1fr 1fr',
                    gap: 12,
                    alignItems: 'end',
                  }}
                >
                  <span style={HUD_COL_HEADER}>HP</span>
                  <span style={HUD_COL_HEADER}>MP</span>
                  <span style={HUD_COL_HEADER}>LIMIT</span>
                  <span style={HUD_COL_HEADER}>TIME</span>
                </div>

                <div style={{ display: 'grid', gap: 8, paddingTop: 2 }}>
                  {BATTLE_HUD_PARTY.map((m) => (
                    <div
                      key={m.name}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '152px 68px 1fr 1fr',
                        gap: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Gauge
                        variant="hp"
                        aria-label={`${m.name} HP`}
                        value={m.hp}
                        max={m.maxHp}
                        valueText={`${m.hp}/${m.maxHp}`}
                      />
                      <Gauge
                        variant="mp"
                        aria-label={`${m.name} MP`}
                        value={m.mp}
                        max={m.maxMp}
                        valueText={String(m.mp)}
                      />
                      <Gauge
                        variant="limit"
                        aria-label={`${m.name} Limit`}
                        value={m.limit}
                        max={100}
                        showValues={false}
                      />
                      <Gauge
                        variant="atb"
                        aria-label={`${m.name} Time`}
                        value={m.atb}
                        max={100}
                        showValues={false}
                      />
                    </div>
                  ))}
                </div>
              </Window>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

function HoverCardDemo() {
  return (
    <Window compact>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mako-muted">Weapon:</span>
        <HoverCard>
          <HoverCardTrigger
            href="#buster-sword"
            onClick={(e) => e.preventDefault()}
          >
            Buster Sword
          </HoverCardTrigger>
          <HoverCardContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <div style={{ color: 'var(--mako-label)' }}>Buster Sword</div>
              <div>Attack +18 · Hit +96%</div>
              <div className="mako-muted">Materia Slots: 2 Linked</div>
              <div className="mako-muted">Growth: Normal</div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </Window>
  )
}

function InputOTPDemo() {
  const [code, setCode] = React.useState('777')
  const [status, setStatus] = React.useState('Enter 6-digit Shinra code')
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Window>
        <div style={{ display: 'grid', gap: 10 }}>
          <span className="mako-field-label">Reactor Override Code</span>
          <InputOTP
            maxLength={6}
            pattern="digits"
            value={code}
            onValueChange={(next) => {
              setCode(next)
              if (next.length < 6) setStatus(`Entered: ${next || '-'}`)
            }}
            onComplete={(done) => setStatus(`Override accepted: ${done}`)}
            aria-label="Reactor Override Code"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      </Window>
      <span className="mako-muted">{status}</span>
    </div>
  )
}

function MenubarDemo() {
  const [last, setLast] = React.useState('Select a menu command')
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Menubar aria-label="Main commands">
        <MenubarMenu onAction={(val) => setLast(`Item -> ${val}`)}>
          <MenubarTrigger>Item</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="Use">Use</MenubarItem>
            <MenubarItem value="Arrange">Arrange</MenubarItem>
            <MenubarSeparator />
            <MenubarItem value="Key Items">Key Items</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu onAction={(val) => setLast(`Magic -> ${val}`)}>
          <MenubarTrigger>Magic</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="Restore">Restore</MenubarItem>
            <MenubarItem value="Fire">Fire</MenubarItem>
            <MenubarItem value="Ice">Ice</MenubarItem>
            <MenubarItem value="Bolt">Bolt</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu onAction={(val) => setLast(`Equip -> ${val}`)}>
          <MenubarTrigger>Equip</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="Weapon">Weapon</MenubarItem>
            <MenubarItem value="Armor">Armor</MenubarItem>
            <MenubarItem value="Accessory">Accessory</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="mako-muted">{last}</span>
    </div>
  )
}

function PaginationDemo() {
  const [page, setPage] = React.useState(1)
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Pagination pageCount={10} page={page} onPageChange={setPage} />
      <span className="mako-muted">Page {page} of 10</span>
    </div>
  )
}

function SkeletonDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 440 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Skeleton width={94} height={104} />
        <div style={{ flex: 1, display: 'grid', gap: 10 }}>
          <Skeleton width="55%" height={22} />
          <Skeleton width="85%" height={18} />
          <Skeleton width="100%" height={14} />
          <Skeleton width="72%" height={14} />
        </div>
      </div>
    </Window>
  )
}

function SpinnerDemo() {
  return (
    <div style={{ display: 'grid', gap: 14, placeItems: 'center' }}>
      <Window compact>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Spinner label="Loading save data" />
          <span>Loading Save Data...</span>
        </div>
      </Window>
      <Button disabled>
        <Spinner label="Saving" />
        <span style={{ marginLeft: 10 }}>Saving...</span>
      </Button>
    </div>
  )
}

export const BATCH3_DOCS: DocEntry[] = [
  {
    id: 'collapsible',
    name: 'Collapsible',
    category: 'components',
    description:
      'Single expandable/collapsible section (@ui-sdk/react/collapsible) with FF7 pixel triangle caret and sliding panel.',
    Preview: CollapsibleDemo,
    code: `import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@bruceblay/materia-ui'

<Collapsible defaultOpen>
  <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
  <CollapsibleContent>
    Weapon · Buster Sword (ATK +18)
  </CollapsibleContent>
</Collapsible>`,
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'components',
    description:
      'Searchable autocomplete picker (@ui-sdk/react/combobox) pairing the Name Entry input with a floating FF7 command popup.',
    Preview: ComboboxDemo,
    code: `import {
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxContent,
  ComboboxItem,
} from '@bruceblay/materia-ui'

<Combobox defaultValue="Fire">
  <ComboboxLabel>Equip Materia</ComboboxLabel>
  <ComboboxInput placeholder="Search Materia..." />
  <ComboboxContent>
    <ComboboxItem value="Fire">Fire</ComboboxItem>
    <ComboboxItem value="Ice">Ice</ComboboxItem>
    <ComboboxItem value="Bolt">Bolt</ComboboxItem>
  </ComboboxContent>
</Combobox>`,
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    category: 'components',
    description:
      'Right-click command popup (@ui-sdk/react/menu) with straddling pixel hand cursor and keyboard navigation.',
    Preview: ContextMenuDemo,
    code: `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from '@bruceblay/materia-ui'

<ContextMenu onAction={console.log}>
  <ContextMenuTrigger>Right-click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="Equip">Equip</ContextMenuItem>
    <ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="Remove">Remove</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'components',
    description:
      'Edge-anchored slide-over FF7 bevel window (@ui-sdk/react/drawer) supporting right, left, top, and bottom sides.',
    Preview: DrawerDemo,
    code: `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from '@bruceblay/materia-ui'

<Drawer side="right">
  <DrawerTrigger>Party Status</DrawerTrigger>
  <DrawerContent>
    <DrawerTitle>Active Party</DrawerTitle>
    <DrawerDescription>Cloud · LV 36 · HP 1756/1756</DrawerDescription>
    <DrawerClose>Close</DrawerClose>
  </DrawerContent>
</Drawer>`,
  },
  {
    id: 'hover-card',
    name: 'Hover Card',
    category: 'components',
    description:
      'Preview popup (@ui-sdk/react/hover-card) that opens an overlapping FF7 inspection window on link hover or focus.',
    Preview: HoverCardDemo,
    code: `import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@bruceblay/materia-ui'

<HoverCard>
  <HoverCardTrigger href="#buster-sword">Buster Sword</HoverCardTrigger>
  <HoverCardContent>
    Attack +18 · Materia Slots: 2 Linked
  </HoverCardContent>
</HoverCard>`,
  },
  {
    id: 'input-otp',
    name: 'Input OTP',
    category: 'components',
    description:
      'Segmented verification code input (@ui-sdk/react/otp-input) styled after FF7 Name Entry periwinkle character dashes.',
    Preview: InputOTPDemo,
    code: `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from '@bruceblay/materia-ui'

<InputOTP maxLength={6} pattern="digits" aria-label="Code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
  },
  {
    id: 'menubar',
    name: 'Menubar',
    category: 'components',
    description:
      'Horizontal top command bar (@ui-sdk/react/menubar) with keyboard-linked dropdown menus and FF7 hand selection.',
    Preview: MenubarDemo,
    code: `import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from '@bruceblay/materia-ui'

<Menubar>
  <MenubarMenu onAction={console.log}>
    <MenubarTrigger>Item</MenubarTrigger>
    <MenubarContent>
      <MenubarItem value="Use">Use</MenubarItem>
      <MenubarSeparator />
      <MenubarItem value="Key Items">Key Items</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'components',
    description:
      'Page navigator (@ui-sdk/react/pagination) with pixel-crisp Prev/Next arrows, ellipsis collapsing, and active cyan highlight.',
    Preview: PaginationDemo,
    code: `import { Pagination } from '@bruceblay/materia-ui'

<Pagination pageCount={10} defaultPage={1} onPageChange={console.log} />`,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'components',
    description:
      'Recessed blue-trough loading placeholder with subtle Mako shimmer for pending portraits, stats, and list rows.',
    Preview: SkeletonDemo,
    code: `import { Skeleton, Window } from '@bruceblay/materia-ui'

<Window>
  <Skeleton width={94} height={104} />
  <Skeleton width="60%" height={22} />
</Window>`,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'components',
    description:
      'Stepped 3-orb Materia loading indicator with accessible status role for pending actions and save operations.',
    Preview: SpinnerDemo,
    code: `import { Spinner } from '@bruceblay/materia-ui'

<Spinner label="Loading save data" />`,
  },
]
