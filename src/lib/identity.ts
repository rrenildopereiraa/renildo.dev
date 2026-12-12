/**
 * Fields the site and CV agree on about the same person.
 *
 * Kept separate from either config so name, role, url and linkedin have one
 * source of truth while each document keeps its own email and everything else.
 */

export type Identity = {
  name: string;
  /** The name as it is signed. */
  firstName: string;
  role: string;
  url: string;
  linkedin: string;
};
