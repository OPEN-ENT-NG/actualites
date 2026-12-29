import { ButtonSkeleton, Flex, Image, TextSkeleton } from '@edifice.io/react';

export function ThreadsSettingSkeleton() {
  return (
    <Flex
      className="align-items-start align-items-md-center px-8 py-12 py-md-8 p-lg-12 admin-thread rounded"
      gap="24"
      fill
    >
      <Image height={80} width={80} alt="" className="placeholder" src="" />
      <Flex
        fill
        className="thread-setting-content flex-column flex-md-row align-items-md-center gap-8 gap-md-24"
      >
        <Flex direction="column" gap="4" fill>
          <TextSkeleton className="col-12 col-md-8 col-xl-6" size="lg" />
          <TextSkeleton className="col-11 col-md-4 col-xl-4" />
        </Flex>
        <Flex
          gap="4"
          className="col-3 pe-lg-40 align-self-end align-self-md-auto"
          align="center"
          justify="end"
        >
          <ButtonSkeleton className="d-none d-lg-block col-4" size="sm" />
          <ButtonSkeleton className="d-none d-lg-block col-4" size="sm" />
          <ButtonSkeleton className="col-4" size="sm" />
        </Flex>
      </Flex>
    </Flex>
  );
}
