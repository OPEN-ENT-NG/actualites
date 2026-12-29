import {
  Checkbox,
  Divider,
  Flex,
  useBreakpoint,
  useEdificeClient,
} from '@edifice.io/react';
import { clsx } from 'clsx';
import { ChangeEvent } from 'react';
import { ThreadIcon } from '~/components/ThreadIcon';
import { useI18n } from '~/hooks/useI18n';
import { Thread } from '~/models/thread';

export function ThreadSetting({
  thread,
  threadInfosCount,
  checked,
  onCheckedChange,
}: {
  thread: Thread;
  threadInfosCount: { count: number };
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const { t } = useI18n();
  const { md, xl } = useBreakpoint();
  const { user } = useEdificeClient();

  const handleCheckClick = (e: ChangeEvent<HTMLInputElement>) => {
    onCheckedChange(e.currentTarget.checked);
  };

  const classes = clsx('overflow-hidden', {
    'opacity-50': !checked,
  });

  const userRole: string =
    thread.owner.id === user?.userId
      ? 'owner'
      : thread.sharedRights?.includes('thread.manager')
        ? 'manager'
        : thread.sharedRights?.includes('thread.publish')
          ? 'publish'
          : thread.sharedRights?.includes('thread.contrib')
            ? 'contributor'
            : 'read';

  const structureName =
    thread.structure?.name || t('actualites.adminThreads.noStructure');
  const infosCount = t(
    'actualites.adminThreads.threadInfoCount',
    threadInfosCount,
  );
  const structureClasses = clsx({ 'text-red-500': !thread.structure });

  return (
    <Flex
      data-testid="thread-div"
      className="align-items-start align-items-md-center px-8 py-12 py-md-8 p-lg-12 thread rounded"
      gap="24"
      fill
    >
      <ThreadIcon thread={thread} iconSize="80" hidden={!checked} />
      <Flex
        fill
        className="thread-setting-content flex-column flex-md-row align-items-md-center gap-8 gap-md-24"
      >
        <Flex direction="column" gap="4" fill className={classes}>
          <strong className={md ? 'text-truncate' : 'text-break'}>
            {thread.title}
          </strong>
          <div>{t(`actualites.threadsSetting.rights.${userRole}`)}</div>
          {md ? (
            <Flex
              direction={xl ? 'row' : 'column'}
              align={xl ? 'center' : 'start'}
              wrap="nowrap"
              className="text-gray-700"
              fill
            >
              <div
                data-testid="thread-div-structure-name"
                className={clsx('text-truncate', structureClasses)}
              >
                {structureName}
              </div>
              {xl && <Divider vertical className="border-gray-700" />}
              <div data-testid="thread-div-infos-count" className="text-nowrap">
                {infosCount}
              </div>
            </Flex>
          ) : (
            <div className="text-gray-700 text-break">
              <span
                data-testid="thread-div-structure-name"
                className={structureClasses}
              >
                {structureName}
              </span>
              <span aria-hidden="true"> | </span>
              <span data-testid="thread-div-infos-count">{infosCount}</span>
            </div>
          )}
        </Flex>
        <div className="align-self-end align-self-md-auto">
          <Checkbox
            label={t('actualites.threadsSetting.displayThread')}
            aria-label={`${t('actualites.threadsSetting.displayThread')} : ${thread.title}`}
            onChange={handleCheckClick}
            checked={checked}
            data-testid={`thread-${thread.id}-checkbox`}
          />
        </div>
      </Flex>
    </Flex>
  );
}
